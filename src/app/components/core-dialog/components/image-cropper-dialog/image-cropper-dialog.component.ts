import { MatSliderModule } from '@angular/material/slider';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatSnackBar } from '@angular/material/snack-bar';
import { finalize, lastValueFrom } from 'rxjs';
import { CameraDialogComponent } from '../camera-dialog/camera-dialog.component';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { ImageValidatorService } from '../../../profile-upload/services/image-validator.service';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../../../button/button.component';
import { IconButtonComponent } from '../../../icon-button/icon-button.component';
import Cropper from 'cropperjs';
import { CoreDialogData } from '../../types/core-dialog-data';
import { SnackbarService } from '../../../../services/snackbar.service';


interface Data extends Object {
    image: File
    size: CropSize
    croppedCanvasConfig: Cropper.GetCroppedCanvasOptions
    useFaceDetection?: boolean
    lockcropbox?: boolean
}

enum Direction {
    Left = "left",
    Right = 'right',
    X = 'x',
    Y = 'y',
}

export enum CropSize {
    PROFILE = 1,
    USER_IMAGE = 5 / 6,
    IDCARD = 5 / 3,
    Photo = .8,
    FREE = NaN
}

enum Zoom {
    In = 0.1,
    Out = -0.1
}

@Component({
    selector: 'app-image-cropper-dialog',
    templateUrl: './image-cropper-dialog.component.html',
    styleUrls: ['./image-cropper-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        MatDialogModule,
        MatIconModule,
        TranslateModule,
        FormsModule,
        ReactiveFormsModule,
        MatSliderModule,
        IconButtonComponent,
        ButtonComponent
    ]
})
export class ImageCropperDialogComponent<T> implements AfterViewInit, OnDestroy {

    resource: SafeResourceUrl;
    checkFaceControl = new FormControl(true);
    isAllowToggleFaceDetectionFunction: boolean = false;

    cropper!: Cropper;

    private url: string;
    @ViewChild('imageCrop', { static: true }) private imageCrop!: ElementRef<HTMLImageElement>

    readonly Direction = Direction;
    readonly Zoom = Zoom;
    readonly MAX_ZOOM = 50;
    readonly MIN_ZOOM = 10;

    readonly WIDTH = 300;
    readonly HEIGHT = 375;

    isFreeCrop = false;
    zoom = this.MAX_ZOOM / 2;

    handleCrop: Function = this.handleFaceDetectionCrop;

    private _useFaceDetection = true;

    set isFaceDetection(value: boolean) {
        if (value) {
            this.handleCrop = this.handleFaceDetectionCrop;
        } else {
            this.handleCrop = this.onCrop;
        }
        this._useFaceDetection = value;
    }

    @ViewChild("canvas", { static: true }) filterCanvas!: ElementRef<HTMLCanvasElement>;
    filterCanvasContext!: CanvasRenderingContext2D;

    brightness = 100;
    contrast = 100;
    cropSize = 100;

    constructor(
        private sanitizer: DomSanitizer,
        private _ref: MatDialogRef<ImageCropperDialogComponent<T>>,
        private _ngZone: NgZone,
        private _cd: ChangeDetectorRef,
        private _imageValidatorService: ImageValidatorService,
        private _snackbar: MatSnackBar,
        private _dialog: MatDialog,
        private snackbarService: SnackbarService,
        @Inject(MAT_DIALOG_DATA) private data: CoreDialogData<T>

    ) {
        const dialogData = data.componentData;
        this.url = URL.createObjectURL(dialogData.image);
        this.resource = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
        if (this.data.hasOwnProperty("useFaceDetection")) {
            this.isFaceDetection = dialogData.useFaceDetection as boolean;
        }
        this._ref.updateSize("1080px");
    }

    ngAfterViewInit(): void {
        const context = this.filterCanvas.nativeElement.getContext("2d", {
            willReadFrequently: true
        });
        if (!context) {
            throw new Error("Failed to get 2D context for the canvas.");
        }
        this.filterCanvasContext = context;

        this._ngZone.runOutsideAngular(() => {
            this.cropper = new Cropper(this.imageCrop.nativeElement, {
                responsive: true,
                initialAspectRatio: this.data.componentData.size,
                dragMode: 'move',
                center: true,
                minContainerHeight: 428,
                ready: () => {
                    this.draw();
                },
                zoom: event => {
                    if (event.detail.ratio > event.detail.oldRatio) {
                        if (this.zoom >= this.MAX_ZOOM) {
                            event.preventDefault();
                            this.zoom = this.MAX_ZOOM;
                        } else {
                            this.zoom += 1;
                        }
                    } else {
                        if (this.zoom <= this.MIN_ZOOM) {
                            event.preventDefault();
                            this.zoom = this.MIN_ZOOM;
                        } else {
                            this.zoom -= 1;
                        }
                    }
                    this.draw();
                    this._cd.detectChanges();
                },
                cropmove: (e) => {
                    const data = this.cropper.getCropBoxData();
                    this.cropSize = data.width / this.WIDTH * 100;
                    this.draw();
                    this._cd.detectChanges();
                },
                cropend: () => {
                    const data = this.cropper.getCropBoxData();
                    this.cropSize = data.width / this.WIDTH * 100;
                    this.draw();
                    this._cd.detectChanges();
                },
            });
            this.cropper.setCropBoxData({
                width: this.WIDTH,
                height: this.HEIGHT
            });
            if (this._useFaceDetection) {
                this.onLockCrop();
            }
        });
    }

    ngOnDestroy(): void {
        URL.revokeObjectURL(this.url);
        this.cropper.destroy();
    }

    async handleTakeNewPicture() {
        const takePhoto = await lastValueFrom(this._dialog.open(CameraDialogComponent, {
            width: '998px',
            disableClose: true,
            autoFocus: false,
        }).afterClosed());
        if (!takePhoto) return;
        URL.revokeObjectURL(this.url);
        this.url = URL.createObjectURL(takePhoto);
        this.resource = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
        this.cropper.replace(this.url);
        this._cd.markForCheck();
    }

    onFreeCrop() {
        const canvas = this.cropper.getCanvasData();
        this.cropper.setAspectRatio(CropSize.FREE);
        this.cropper.setCropBoxData({
            width: canvas.width,
            height: canvas.height,
            top: canvas.top,
            left: canvas.left
        });
        this.isFreeCrop = true;
    }

    onLockCrop() {
        this.cropper.setAspectRatio(this.data.componentData.size);
        this.isFreeCrop = false;
    }

    onRotate(type: Direction): void {
        switch (type) {
            case Direction.Left:
                this.cropper.rotate(-1);
                break;
            case Direction.Right:
                this.cropper.rotate(1);
        }
    }

    onReverse(dir: Direction): void {
        switch (dir) {
            case Direction.Y:
                this.cropper.scaleY(-1 * this.cropper.getData().scaleY);
                break;
            case Direction.X:
                this.cropper.scaleX(-1 * this.cropper.getData().scaleX);
                break;
        }
    }

    onZoom(ratio: Zoom) {
        this.cropper.zoom(ratio);
    }

    onZoomChange(value: number) {
        if (value > this.zoom) {
            while (this.zoom < value) {
                this.cropper.zoom(Zoom.In);
            }
        } else {
            while (this.zoom > value) {
                this.cropper.zoom(Zoom.Out);
            }
        }
    }

    reset(): void {
        this.zoom = this.MAX_ZOOM / 2;

        this.cropper.reset();
        this.contrast = 100;
        this.brightness = 100;
        this.cropSize = 100;
        this.cropper.setCropBoxData({
            height: this.HEIGHT,
            width: this.WIDTH
        });
        this.draw();
    }

    draw() {
        this.clearFilterCanvas();
        const data = this.cropper.getData();
        this.filterCanvasContext.filter = `brightness(${this.brightness}%) contrast(${this.contrast}%)`;
        this.filterCanvasContext.drawImage(this.imageCrop.nativeElement, data.x, data.y, data.width, data.height, 0, 0, this.WIDTH, this.HEIGHT);
    }

    clearFilterCanvas() {
        const { width, height } = this.filterCanvas.nativeElement;
        this.filterCanvasContext.clearRect(0, 0, width, height);
    }

    handleBrightnessChange(value: number) {// MatSliderChange
        this.brightness = value;
        this.draw();
    }

    handleContrastChange(value: number) {// MatSliderChange
        this.contrast = value;
        this.draw();
    }

    handleCropSizeChange(value: number) {// MatSliderChange
        this.cropSize = value;
        this.cropper.setCropBoxData({
            height: this.HEIGHT / 100 * value,
            width: this.WIDTH / 100 * value
        });
        this.draw();
    }

    async handleFaceDetectionCrop() {
        const canvas = this.filterCanvas.nativeElement;
        canvas.toBlob((data) => {
            if (!data) return;
            const url = URL.createObjectURL(data);
            this._imageValidatorService.validateOneFaceCenter(url)
                .pipe(finalize(() => {
                    URL.revokeObjectURL(url);
                }))
                .subscribe({
                next: () => {
                    this._ref.close(canvas);
                    },
                    error: err => {
                        if (err?.message) {
                            this._throwError(err.message);
                        }
                    }
                });
        }, this.data.componentData.image.type);
    }

    private _throwError(msg: string): void {
        this.snackbarService.error({
            message: msg,
        });
    }

    onCrop(): void {
        const cropped = this.filterCanvas.nativeElement;
        this._ref.close(cropped);
    }
}
