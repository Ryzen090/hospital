import { Component, EventEmitter, inject, Output } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
    selector: 'app-historical-confirm-request',
    imports: [
        TranslateModule,
        MatIconModule,
        MatDividerModule,
        ButtonComponent,
    ],
    templateUrl: './historical-confirm-request.component.html',
    styleUrl: './historical-confirm-request.component.scss',
})
export class HistoricalConfirmRequestComponent {
    private _snackbarService = inject(SnackbarService);

    fileInfo: any = null;
    @Output() onSend: EventEmitter<any> = new EventEmitter();

    isExcel(name: string) {
        let ext = ['csv', 'xlsx'];
        let e = name.split('.').pop() || '';
        return ext.includes(e);
    }

    throwError(msg: string): void {
        this._snackbarService.error({ message: msg });
    }

    onDropFile(e: DragEvent): void {
        e.preventDefault();
        if (!e.dataTransfer) return;
        const file = e.dataTransfer.items[0]?.getAsFile();
        if (!file) return;
        if (!this.isExcel(file?.name)) {
            this.throwError('error_message.file_unsupported');
            return;
        }

        this.fileInfo = file;
    }

    onUploadFile(event: any) {
        Array.from(event.target.files).forEach((file: any) => {
            if (!this.isExcel(file?.name)) {
                this.throwError('error_message.file_unsupported');
                return;
            }
            this.fileInfo = file;
        });
    }

    onSendRequest() {
        this.onSend.emit();
    }
}
