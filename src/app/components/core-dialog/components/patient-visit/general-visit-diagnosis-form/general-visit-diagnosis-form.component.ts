import { Component, Inject, OnInit } from '@angular/core';
import {
    UntypedFormGroup,
    UntypedFormControl,
    Validators,
    ReactiveFormsModule,
} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CoreDialogData } from '../../../types/core-dialog-data';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../../../../button/button.component';
import { FormDatePickerComponent } from '../../../../form-date-picker/form-date-picker.component';
import { FormSelectModule } from '../../../../form-select/form-select.module';
import { FormInputComponent } from '../../../../form-input/form-input.component';
import { SnackbarService } from '../../../../../services/snackbar.service';

@Component({
    selector: 'app-general-visit-diagnosis-form',
    imports: [
        TranslateModule,
        ReactiveFormsModule,
        ButtonComponent,
        FormSelectModule,
        FormDatePickerComponent,
        FormInputComponent,
    ],
    templateUrl: './general-visit-diagnosis-form.component.html',
    styleUrl: './general-visit-diagnosis-form.component.scss',
})
export class GeneralVisitDiagnosisFormComponent<T> implements OnInit {
    formGroup!: UntypedFormGroup;
    data: any;
    immunization_types: any[] = [];

    constructor(
        private _dialogRef: MatDialogRef<GeneralVisitDiagnosisFormComponent<T>>,
        private _snackbar: MatSnackBar,
        private _snackbarService: SnackbarService,
        @Inject(MAT_DIALOG_DATA) private inject_data: CoreDialogData<T>
    ) {
        this.data = inject_data.componentData;
        this.formGroup = new UntypedFormGroup({
            diagnosis_status: new UntypedFormControl('', Validators.required),
            diagnosis_date: new UntypedFormControl('', Validators.required),
            adverse_effect: new UntypedFormControl('', Validators.required),
            diagnosis_desc: new UntypedFormControl('', Validators.required),
        });
    }

    ngOnInit(): void {
        if (!this.data?.isCreate) {
            this.formGroup.disable();
        }
        this.immunization_types = [
            { code: 'Hepatitis', name: 'Hepatitis B' },
            { code: 'MMR', name: 'MMR' },
            { code: 'Tetanus', name: 'Tetanus' },
            { code: 'Influenza', name: 'Influenza' },
            { code: 'COVID-19 Booster', name: 'COVID-19 Booster' },
        ];
    }

    onSaveAndNew() {
        const value = this.formGroup.value;
        this.formGroup.reset();
        this._snackbarService.success({message: 'success'});
    }

    onSaveAndClose() {
        const value = this.formGroup.value;
        this._dialogRef.close(value);
    }
}
