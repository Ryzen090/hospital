import {
    ChangeDetectorRef,
    Component,
    EventEmitter,
    inject,
    Input,
    OnInit,
    Output,
} from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-hospital-profile-upload',
    imports: [ButtonComponent, MatIconModule, TranslateModule, ],
    templateUrl: './hospital-profile-upload.component.html',
    styleUrl: './hospital-profile-upload.component.scss',
})
export class HospitalProfileUploadComponent {
    @Input() apiImageUrl: string | null = null;
    @Input() previewUrl: SafeResourceUrl | null = null;
    @Input() isVendor: boolean = false;
    @Input() isShowDescription: boolean = true;
    @Input() isUpload: boolean = true;
    @Output() fileSelected = new EventEmitter<File>();
    private cdr = inject(ChangeDetectorRef);
    private sanitizer = inject(DomSanitizer);

    constructor() {}
    async onFileChange(e: Event) {
        const input = e.target as HTMLInputElement;
        if (!input.files || !input.files.length) {
            return;
        }

        const inpFile = input.files[0];
        if (!/^image\/(jpe?g|png)$/.test(inpFile.type)) {
            console.error('Invalid file type. Only JPEG and PNG are allowed.');
            return;
        }


        if (inpFile.size > 10000000) {
            // 10MB size limit
            console.error('File size exceeds the 10MB limit.');
            return;
        }

        this.previewUrl = URL.createObjectURL(inpFile);

        this.fileSelected.emit(inpFile);

        this.cdr.markForCheck();
    }
}
