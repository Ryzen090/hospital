import { Component, Inject, OnInit } from '@angular/core';
import {
    ReactiveFormsModule,
    UntypedFormControl,
    UntypedFormGroup,
    Validators,
} from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../../../../button/button.component';
import { FormSelectModule } from '../../../../form-select/form-select.module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CoreDialogData } from '../../../types/core-dialog-data';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormInputComponent } from '../../../../form-input/form-input.component';
import { SnackbarService } from '../../../../../services/snackbar.service';

@Component({
    selector: 'app-general-visit-allergy-form',
    imports: [
        TranslateModule,
        ReactiveFormsModule,
        ButtonComponent,
        FormSelectModule,
        FormInputComponent,
    ],
    templateUrl: './general-visit-allergy-form.component.html',
    styleUrl: './general-visit-allergy-form.component.scss',
})
export class GeneralVisitAllergyFormComponent<T> implements OnInit {
    formGroup!: UntypedFormGroup;
    allergy_types: any[] = [];
    allergen_types: any[] = [];
    data: any;

    constructor(
        private _dialogRef: MatDialogRef<GeneralVisitAllergyFormComponent<T>>,
        private _snackbar: MatSnackBar,
        private _snackbarService: SnackbarService,
        @Inject(MAT_DIALOG_DATA) private inject_data: CoreDialogData<T>
    ) {
        this.data = inject_data.componentData;
        if (this.data) {
            this.formGroup = new UntypedFormGroup({
                allergy_type: new UntypedFormControl({
                    value: this.data?.allergy_type
                        ? this.data.allergy_type
                        : '',
                    disabled: true,
                }),
                allergen: new UntypedFormControl({
                    value: this.data?.allergen ? this.data.allergen : '',
                    disabled: true,
                }),
                reaction: new UntypedFormControl({
                    value: this.data?.reaction ? this.data.reaction : '',
                    disabled: true,
                }),
            });
        } else {
            this.formGroup = new UntypedFormGroup({
                allergy_type: new UntypedFormControl('', Validators.required),
                allergen: new UntypedFormControl('', Validators.required),
                reaction: new UntypedFormControl('', Validators.required),
            });
        }
    }

    ngOnInit(): void {
        this.allergy_types = [
            { code: 'Food', name: 'Food' },
            { code: 'Environmental', name: 'Environmental' },
            { code: 'Drug', name: 'Drug' },
            { code: 'Insect', name: 'Insect' },
            { code: 'Chemical', name: 'Chemical' },
        ];

        this.allergen_types = [
            { code: 'Peanuts', name: 'Peanuts' },
            { code: 'Pollen', name: 'Pollen' },
            { code: 'Dust mites', name: 'Dust mites' },
            { code: 'Shellfish', name: 'Shellfish' },
            { code: 'Pet dander', name: 'Pet dander' },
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
