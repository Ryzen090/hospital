import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import {
    AbstractControl,
    FormArray,
    FormBuilder,
    FormControl,
    FormGroup,
    ReactiveFormsModule,
} from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../../../button/button.component';
import { FormSelectModule } from '../../../form-select/form-select.module';
import {
    MatDialogRef,
    MAT_DIALOG_DATA,
    MatDialogModule,
} from '@angular/material/dialog';
import { CoreDialogData } from '../../types/core-dialog-data';
import { GeneralVisitAllergyFormComponent } from '../patient-visit/general-visit-allergy-form/general-visit-allergy-form.component';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
    selector: 'app-sample-colllection-form',
    imports: [
        TranslateModule,
        ReactiveFormsModule,
        ButtonComponent,
        FormSelectModule,
        MatDialogModule,
        MatCheckboxModule,
    ],
    templateUrl: './sample-colllection-form.component.html',
    styleUrl: './sample-colllection-form.component.scss',
})
export class SampleColllectionFormComponent<T> implements OnInit {
    form!: FormGroup;
    data: any[] = [];
    isView: boolean = false;

    constructor(
        private _dialogRef: MatDialogRef<SampleColllectionFormComponent<T>>,
        private _cdr: ChangeDetectorRef,
        private fb: FormBuilder,
        @Inject(MAT_DIALOG_DATA) private inject_data: CoreDialogData<T>
    ) {
        this.data = inject_data.componentData?.data;
        this.isView = inject_data.componentData?.isView;

    }

    ngOnInit(): void {
        this.form = this.fb.group({
            items: this.fb.array([]),
        });
        this.buildForm();
        if(this.isView) {
            this.form.disable();
        }
        this._cdr.detectChanges();
    }

    buildForm() {
        const itemsArray = this.form.get('items') as FormArray;
        this.data.forEach((item) => {
            itemsArray.push(
                this.fb.group({
                    laboratory_tests: this.fb.array(
                        item.laboratory_tests.map((value: any) =>
                            new FormControl(value?.checked === 1)
                        )
                    ),
                })
            );
        });
    }

    get items(): FormArray {
        return this.form.get('items') as FormArray;
    }

    asFormArray(control: AbstractControl | null) {
        return control as FormArray;
    }

    onSave() {
        const formValue = this.form.value;
        let result: any[] = [];
        let returnValue: any;

        formValue.items.forEach((item: any, i: number) => {
            item.laboratory_tests.forEach((checked: boolean, j: number) => {
                if (checked) {
                    result.push({
                        laboratory_tests:
                            this.data[i]?.laboratory_tests[j]?._id,
                    });
                }
            });
        });
        returnValue = {
            patient_laboratory_tests: result
        }
        this._dialogRef.close(returnValue);
    }
}
