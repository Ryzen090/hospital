import { ChangeDetectorRef, Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';
import { CropSize } from '../core-dialog/components/image-cropper-dialog/image-cropper-dialog.component';
import { fromEvent, lastValueFrom, Observable } from 'rxjs';
import { DialogService } from '../../services/dialog.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { StaticFilePipe } from '../../pipes/static-file.pipe';
import { SafePipe } from '../../pipes/safe.pipe';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { SnackbarService } from '../../services/snackbar.service';
import { IconButtonComponent } from '../icon-button/icon-button.component';

@Component({
    selector: 'app-profile-upload',
    templateUrl: './profile-upload.component.html',
    styleUrl: './profile-upload.component.scss',
    providers: [
        StaticFilePipe,
        SafePipe,
        {
            useExisting: ProfileUploadComponent,
            multi: true,
            provide: NG_VALUE_ACCESSOR
        },
    ],
    imports: [
        ButtonComponent,
        TranslateModule,
        MatIconModule,
        IconButtonComponent
        // StaticFilePipe
    ],
})
export class ProfileUploadComponent implements ControlValueAccessor {
    private dialog = inject(DialogService);
    private cdr = inject(ChangeDetectorRef);
    private sanitizer = inject(DomSanitizer);
    private staticFilePipe = inject(StaticFilePipe);
    private snackbar = inject(SnackbarService);

    previewUrl: SafeResourceUrl | null = null;

    value: File | string | null = null;
    disabled: boolean = false;

    onChange = (value: any) => { };
    onTouched = () => { };

    writeValue(value: string | null): void {
        this.value = value || null;
        this.previewUrl = value ? this.staticFilePipe.transform(value, 'm', true) : null;
        this.cdr.markForCheck();
    }

    registerOnChange(fn: (value: string) => void): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled = isDisabled;
    }

    onRemove(): void {
        this.value = null;
        this.previewUrl = null;
        this.onTouched();
        this.onChange(null);
        this.cdr.markForCheck();
    }

    async onFileChange(e: Event) {
        const input = e.target as HTMLInputElement;
        if (!input.files || !input.files.length) {
            // NO FILE PICKED
            return;
        }

        const inpFile = input.files[0];
        if (!/^image\/(jpe?g|png)$/.test(inpFile.type)) {
            this.snackbar.error({message: "error_message.invalid_file_type"});
            return;
        }

        const payload = { image: inpFile, size: CropSize.Photo };
        const cropped = await lastValueFrom(this.dialog.openImageCropperDialog(payload));
        if (!cropped) return;


        const file = await new Promise<Blob>((res: any) => { cropped.toBlob(res, inpFile.type, 1) });
        if (file.size > 10000000) {
            this.snackbar.error({message: "error_message.large_file_size"});
            return;
        }

        let fileData = new File([file], inpFile.name, {
            type: inpFile.type
        });
        this.value = fileData;
        this.onTouched();
        this.onChange(fileData);

        this.previewUrl = URL.createObjectURL(fileData);
        this.cdr.markForCheck();
    }

    async openCameraDialog() {
        const result = await lastValueFrom(this.dialog.openCameraDialog());
        if (!result) return;

        const payload = { image: result, size: 0.8 };
        const cropperResponse = await lastValueFrom(this.dialog.openImageCropperDialog(payload));
        if (!cropperResponse) return;

        cropperResponse.toBlob((blob: Blob) => {
            const file = blob as File;
            if (!/image\/./.test(file.type)) {
                // FILE UNSUPPORTED
                this.snackbar.error({message: "error_message.file_unsupported"});
                return;
            }

            this._readFile(file).subscribe(result => {
                this.value = file;
                this.onTouched();
                this.onChange(file);

                this.previewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(result);
                this.cdr.markForCheck();
            });
            // this.onFile(blob as File);
        }, result.type, 1);
    }

    private _readFile(file: File | Blob): Observable<string> {
        return new Observable(subscriber => {
            const reader = new FileReader();
            fromEvent<ProgressEvent<FileReader>>(reader, "load").subscribe(e => {
                const result = e.target?.result as string;
                subscriber.next(result);
                subscriber.complete();
            });
            reader.readAsDataURL(file);
        });
    }
}

