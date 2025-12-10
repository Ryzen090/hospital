import { Component, Inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { FormInputComponent } from '../../../../form-input/form-input.component';
import { FormSelectModule } from '../../../../form-select/form-select.module';
import { ButtonComponent } from '../../../../button/button.component';
import { TranslateModule } from '@ngx-translate/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CoreDialogData } from '../../../types/core-dialog-data';
import { SnackbarService } from '../../../../../services/snackbar.service';

@Component({
    selector: 'app-general-visit-vital-form',
    imports: [
        TranslateModule,
        ReactiveFormsModule,
        FormInputComponent,
        FormSelectModule,
        ButtonComponent,
    ],
    templateUrl: './general-visit-vital-form.component.html',
    styleUrl: './general-visit-vital-form.component.scss',
})
export class GeneralVisitVitalFormComponent<T> implements OnInit {
    formGroup!: UntypedFormGroup;
    avpuTypes: any[] = [];
    data: any;

    constructor(
        private _dialogRef: MatDialogRef<GeneralVisitVitalFormComponent<T>>,
        private _snackbar: MatSnackBar,
        private _snackbarService: SnackbarService,
        @Inject(MAT_DIALOG_DATA) private inject_data: CoreDialogData<T>
    ) {
        this.data = inject_data.componentData;

        this.formGroup = new UntypedFormGroup({
            systolic: new UntypedFormControl('', Validators.required),
            diastolic: new UntypedFormControl('', Validators.required),
            temperature: new UntypedFormControl('', Validators.required),
            heart_rate: new UntypedFormControl('', Validators.required),
            resiration_rate: new UntypedFormControl('', Validators.required),
            blood_oxygen: new UntypedFormControl('', Validators.required),
            weight: new UntypedFormControl('', Validators.required),
            height: new UntypedFormControl('', Validators.required),
            urine_output: new UntypedFormControl('', Validators.required),
            blood_sugar: new UntypedFormControl('', Validators.required),
            avpu: new UntypedFormControl('', Validators.required),
        });
    }

    ngOnInit(): void {
        this.avpuTypes = [
            { code: 'alert', name: 'alert' },
            { code: 'verbal', name: 'verbal' },
            { code: 'pain', name: 'pain' },
            { code: 'unresponsive', name: 'unresponsive' },
        ];
        if (this.data) {
            this.formGroup.patchValue({
                systolic: 130,
                diastolic: 80,
                temperature: 37.2,
                heart_rate: 72,
                resiration_rate: 16,
                blood_oxygen: 98,
                weight: 39,
                height: 160,
                urine_output: '200 (over the last X hours)',
                blood_sugar: 10,
                avpu: 'alert',
            });
            this.formGroup.disable();
        } else {
            this.formGroup.setValue({
                systolic: 130,
                diastolic: 80,
                temperature: 37.2,
                heart_rate: 72,
                resiration_rate: 16,
                blood_oxygen: 98,
                weight: 39,
                height: 160,
                urine_output: '200 (over the last X hours)',
                blood_sugar: 10,
                avpu: 'alert',
            });
        }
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
