import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ButtonComponent } from '../../../button/button.component';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { SafeResourceUrl, DomSanitizer } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { FormSelectModule } from '../../../form-select/form-select.module';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomKeyValuePipe } from '../../../../pipes/custom-key-value.pipe';
import { IconButtonComponent } from '../../../icon-button/icon-button.component';

@Component({
    selector: 'app-camera-dialog',
    templateUrl: './camera-dialog.component.html',
    styleUrl: './camera-dialog.component.scss',
    imports: [
        ButtonComponent,
        IconButtonComponent,
        MatIconModule,
        MatDialogModule,
        TranslateModule,
        FormSelectModule,
        FormsModule,
        ReactiveFormsModule,
        CustomKeyValuePipe,
    ],
})
export class CameraDialogComponent implements AfterViewInit, OnDestroy {
    private _cameraView!: ElementRef<HTMLVideoElement>;

    @ViewChild("cameraView")
    set cameraView(value: ElementRef<HTMLVideoElement>) {
        this._cameraView = value;
        if (this._stream && value && this.cameraView) {
            this.cameraView.nativeElement.srcObject = this._stream;
        }
    }
    get cameraView() {
        return this._cameraView;
    }

    form = new FormGroup({
        device: new FormControl(''),
        resolution: new FormControl("hd"),
    });

    private _canvas: HTMLCanvasElement;
    private _context: CanvasRenderingContext2D;
    // private _sound: HTMLAudioElement;
    private _stream!: MediaStream;
    private _imageCapture?: any;
    unsupported = false;
    nodevice = false;
    imageSource?: SafeResourceUrl | null;
    error: boolean = false;
    devices: any[] = []
    loading: boolean = true;
    readonly RESOLUTIONS: any = {
        fullhd: { width: { exact: 1920 }, height: { exact: 1080 } },
        hd: { width: { exact: 1280 }, height: { exact: 720 } },
        vga: { width: { exact: 640 }, height: { exact: 480 } },
        qvga: { width: { exact: 320 }, height: { exact: 240 } }
    }

    data?: Blob;

    onCapture = this._onTakeVideoFrame;

    constructor(
        private domSanitizer: DomSanitizer,
        private _self: MatDialogRef<CameraDialogComponent>,
        private _cd: ChangeDetectorRef
    ) {
        this._canvas = document.createElement("canvas");
        this._context = this._canvas.getContext("2d", { willReadFrequently: true })!;
        if ("ImageCapture" in window) {
            this.onCapture = this._onTakePhoto;
        }
    }

    ngAfterViewInit(): void {
        this.initCamera();
    }

    onVideoMetaDataLoaded() {
        this._canvas.width = this.cameraView.nativeElement.videoWidth;
        this._canvas.height = this.cameraView.nativeElement.videoHeight;
    }

    async _onTakePhoto() {
        try {
            const setting = { fillLightMode: "flash" } as any;
            if (this.RESOLUTIONS[this.resolution]) {
                setting.imageHeight = this.RESOLUTIONS[this.resolution].width.exact,
                    setting.imageWidth = this.RESOLUTIONS[this.resolution].height.exact
            }

            this.data = await this._imageCapture.takePhoto(setting);
            this.imageSource = this.domSanitizer.bypassSecurityTrustResourceUrl(URL.createObjectURL(this.data!));
        } catch {
            this._onTakeVideoFrame();
        }
    }

    private async _onTakeVideoFrame() {
        this._context.drawImage(this.cameraView.nativeElement, 0, 0, this._canvas.width, this._canvas.height);
        this.data = await new Promise((res: any) => {
            this._canvas.toBlob(res, "image/png", 1);
        });

        this.imageSource = this.domSanitizer.bypassSecurityTrustUrl(this._canvas.toDataURL("image/png", 1));
    }

    onReset() {
        this.imageSource = null;
    }

    private _stopAllTrack() {
        if (!this._stream) return;
        for (const track of this._stream.getTracks()) {
            track.stop();
        }
    }

    onDone() {
        this._self.close(this.data);
    }

    originalOrder(_a: any, _b: any) {
        return 0;
    }

    async initCamera() {
        const devices = await navigator.mediaDevices.enumerateDevices();
        this.devices = devices.filter(device => device.kind == "videoinput");

        this.nodevice = !this.devices || !this.devices.length;
        if (this.nodevice) return;

        this.form.controls["device"].setValue(this.devices[0].deviceId);
        this._getStreamByDeviceID();
    }

    private async _getStreamByDeviceID() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            this.unsupported = true;
        }

        this.loading = true;
        this._stopAllTrack();

        const constraints: MediaStreamConstraints = {
            audio: false,
            video: {
                deviceId: {
                    exact: this.form.controls["device"].value!
                }
            }
        };

        // @ts-ignore
        constraints.video.width = this.RESOLUTIONS[this.resolution].width.exact;
        // @ts-ignore
        constraints.video.height = this.RESOLUTIONS[this.resolution].height.exact;
        // @ts-ignore
        this._canvas.width = constraints.video.width.exact //this.RESOLUTIONS[this.resolution].width.exact;
        // @ts-ignore
        this._canvas.height = constraints.video.height.exact // this.RESOLUTIONS[this.resolution].height.exact;

        try {
            this._stream = await navigator.mediaDevices.getUserMedia(constraints);

            if ("ImageCapture" in window) {
                // @ts-ignore
                this._imageCapture = new ImageCapture(this._stream.getVideoTracks()[0]);
            }

            if (this.cameraView) {
                this.cameraView.nativeElement.srcObject = this._stream;
            }

        } catch (e) {
            console.log(e);

        } finally {
            this.loading = false;
            this._cd.detectChanges();
        }
    }

    onDeviceSelectionChange() {
        this._getStreamByDeviceID();
    }

    onResolutionSelectionChange() {
        this._getStreamByDeviceID();
    }

    get resolution(): string {
        return this.form.controls["resolution"].value as string;
    }

    ngOnDestroy(): void {
        this._stopAllTrack();
    }

}
