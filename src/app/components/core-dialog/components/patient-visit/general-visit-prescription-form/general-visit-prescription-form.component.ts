import { Component, Inject, OnInit } from '@angular/core';
import { FormInputComponent } from '../../../../form-input/form-input.component';
import { ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../../../../button/button.component';
import { FormSelectModule } from '../../../../form-select/form-select.module';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CoreDialogData } from '../../../types/core-dialog-data';
import { SnackbarService } from '../../../../../services/snackbar.service';

@Component({
    selector: 'app-general-visit-prescription-form',
    imports: [
        TranslateModule,
        ReactiveFormsModule,
        ButtonComponent,
        FormSelectModule,
        FormInputComponent,
    ],
    templateUrl: './general-visit-prescription-form.component.html',
    styleUrl: './general-visit-prescription-form.component.scss',
})
export class GeneralVisitPrescriptionFormComponent<T> implements OnInit {
    formGroup!: UntypedFormGroup;
    data: any;
    immunization_types: any[] = [];

    constructor(
        private _dialogRef: MatDialogRef<GeneralVisitPrescriptionFormComponent<T>>,
        private _snackbar: MatSnackBar,
        private _snackbarService: SnackbarService,
        @Inject(MAT_DIALOG_DATA) private inject_data: CoreDialogData<T>
    ) {
        this.data = inject_data.componentData;
        this.formGroup = new UntypedFormGroup({
            medicine: new UntypedFormControl('', Validators.required),
            frequency: new UntypedFormControl('', Validators.required),
            duration: new UntypedFormControl('', Validators.required),
            insruction: new UntypedFormControl('', Validators.required),
            route_admin: new UntypedFormControl('', Validators.required),
            special_instruction: new UntypedFormControl('', Validators.required),
        });
    }

    ngOnInit(): void {
        if (this.data && !this.data?.isCreate) {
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
        this._snackbarService.success({ message: 'success' });
    }

    onSaveAndClose() {
        const value = this.formGroup.value;
        this._dialogRef.close(value);
    }
}
