import { Component, Inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../../../../button/button.component';
import { FormSelectModule } from '../../../../form-select/form-select.module';
import { FormDatePickerComponent } from '../../../../form-date-picker/form-date-picker.component';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CoreDialogData } from '../../../types/core-dialog-data';
import { SnackbarService } from '../../../../../services/snackbar.service';

@Component({
    selector: 'app-general-visit-immunization-form',
    imports: [
        TranslateModule,
        ReactiveFormsModule,
        ButtonComponent,
        FormSelectModule,
        FormDatePickerComponent,
    ],
    templateUrl: './general-visit-immunization-form.component.html',
    styleUrl: './general-visit-immunization-form.component.scss',
})
export class GeneralVisitImmunizationFormComponent<T> implements OnInit {
    formGroup!: UntypedFormGroup;
    data: any;
    immunization_types: any[] = [];

    constructor(
        private _dialogRef: MatDialogRef<GeneralVisitImmunizationFormComponent<T>>,
        private _snackbar: MatSnackBar,
        private _snackbarService: SnackbarService,
        @Inject(MAT_DIALOG_DATA) private inject_data: CoreDialogData<T>
    ) {
        this.data = inject_data.componentData;
        if (this.data) {
            this.formGroup = new UntypedFormGroup({
                immunization: new UntypedFormControl({ value: this.data?.immunization ? this.data.immunization : '', disabled: true }),
                given_date: new UntypedFormControl({ value: this.data?.given_date ? this.data.given_date : '', disabled: true }),
            })
        } else {
            this.formGroup = new UntypedFormGroup({
                immunization: new UntypedFormControl('', Validators.required),
                given_date: new UntypedFormControl('', Validators.required),
            })
        }
    }

    ngOnInit(): void {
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
        this._snackbarService.success({ message: 'success' });
    }

    onSaveAndClose() {
        const value = this.formGroup.value;
        this._dialogRef.close(value);
    }
}
