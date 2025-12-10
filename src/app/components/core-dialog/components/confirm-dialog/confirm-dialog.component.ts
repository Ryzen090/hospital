import { Component, Inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CONFIRM_TYPE } from '../../types/dialog-confirm-type';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../../../button/button.component';
import { FormSelectModule } from '../../../form-select/form-select.module';
import { CoreDialogData } from '../../types/core-dialog-data';

@Component({
    selector: 'app-confirm-dialog',
    templateUrl: './confirm-dialog.component.html',
    styleUrl: './confirm-dialog.component.scss',
    imports: [
        ReactiveFormsModule,
        TranslateModule,
        MatDialogModule,
        MatIconModule,
        ButtonComponent,
        FormSelectModule,
    ],
})
export class ConfirmDialogComponent<T> implements OnInit {
    description: string = '';
    sub_desc: string = '';
    confirm_type: string = '';
    CONFIRM_TYPE_WARNING: string = CONFIRM_TYPE.WARNING;
    CONFIRM_TYPE_REMOVE: string = CONFIRM_TYPE.REMOVE;

    constructor(
        private _dialogRef: MatDialogRef<ConfirmDialogComponent<T>>,
        @Inject(MAT_DIALOG_DATA) private data: CoreDialogData<T>
    ) {}

    ngOnInit(): void {
        const dialogData = this.data.componentData;
        this.description = dialogData?.description ?? '';
        this.confirm_type = dialogData?.confirm_type ?? '';
        this.sub_desc = dialogData?.sub_desc ?? '';
    }
}
