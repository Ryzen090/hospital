// file-upload.component.ts
import { Component, ViewChild, ElementRef, inject } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
    selector: 'app-file-upload',
    standalone: true,
    imports: [
        TranslateModule,
        MatIconModule,
        MatDividerModule,
        ButtonComponent,
    ],
    templateUrl: './file-upload.component.html',
    styleUrl: './file-upload.component.scss',
})
export class FileUploadComponent {
    private _snackbarService = inject(SnackbarService);

    @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
    fileInfo: File | null = null;
    isDragOver: boolean = false;
    readonly MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes

    isExcel(name: string): boolean {
        const ext = ['csv', 'xlsx'];
        const fileExt = name.split('.').pop()?.toLowerCase() || '';
        return ext.includes(fileExt);
    }

    throwError(msg: string): void {
        this._snackbarService.error({ message: msg });
    }

    onDragOver(event: DragEvent): void {
        event.preventDefault();
        this.isDragOver = true;
    }

    onDragLeave(event: DragEvent): void {
        event.preventDefault();
        this.isDragOver = false;
    }

    onDropFile(event: DragEvent): void {
        event.preventDefault();
        this.isDragOver = false;

        const file = event.dataTransfer?.files[0];
        if (!file) return;

        this.validateAndSetFile(file);
    }

    onUploadFile(event: Event): void {
        const target = event.target as HTMLInputElement;
        const file = target.files?.[0];
        if (!file) return;

        this.validateAndSetFile(file);
    }

    triggerFileInput(): void {
        this.fileInput.nativeElement.value = '';
        this.fileInput.nativeElement.click();
    }

    getFileSize(bytes: number): string {
        if (!bytes) return '0 KB';
        const kb = bytes / 1024;
        if (kb < 1024) return `${kb.toFixed(1)} KB`;
        return `${(kb / 1024).toFixed(1)} MB`;
    }

    private validateAndSetFile(file: File): void {
        if (!this.isExcel(file.name)) {
            this.throwError('File format not supported. Please use .csv or .xlsx');
            return;
        }

        if (file.size > this.MAX_FILE_SIZE) {
            this.throwError('File size exceeds 2MB limit');
            return;
        }

        this.fileInfo = file;
    }
}
