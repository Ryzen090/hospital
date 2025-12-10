import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, FormControl, AbstractControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CoreDialogData } from '../../types/core-dialog-data';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../../../button/button.component';
import { FormSelectModule } from '../../../form-select/form-select.module';
import { TranslateObjectPipe } from "../../../../pipes/translate-object.pipe";
import { RadiologyService } from '../../../../services/radiology/radiology.service';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { EmptyListComponent } from "../../../empty-list/empty-list.component";

@Component({
  selector: 'app-radiology-precedure-form',
  imports: [
    TranslateModule,
    ReactiveFormsModule,
    ButtonComponent,
    FormSelectModule,
    MatDialogModule,
    MatCheckboxModule,
    TranslateObjectPipe,
    EmptyListComponent
],
  templateUrl: './radiology-precedure-form.component.html',
  styleUrl: './radiology-precedure-form.component.scss'
})
export class RadiologyPrecedureFormComponent <T> implements OnInit {
    form!: FormGroup;
    data: any[] = [];
    modalities: any[] = [];
    retri_data: any;
    isView: boolean = false;
    private _destroy: Subject<void> = new Subject();
    constructor(
        private _dialogRef: MatDialogRef<RadiologyPrecedureFormComponent<T>>,
        private _cdr: ChangeDetectorRef,
        private fb: FormBuilder,
        private _radiologyService: RadiologyService,
        @Inject(MAT_DIALOG_DATA) private inject_data: CoreDialogData<T>
    ) {
        this.retri_data = inject_data.componentData?.data;
        this.isView = inject_data.componentData?.isView;
        this.form = this.fb.group({
            modality: this.fb.control(null, Validators.required),
            items: this.fb.array([]),
        });
        this.form.markAllAsTouched();
    }

    ngOnInit(): void {
        if(this.retri_data?.type_modalities) {
            this.form.get('modality')?.setValue(this.retri_data?.type_modalities?._id);
            this._fetchTestModalityByPrecedureID(this.retri_data?._id, this.retri_data?.type_modalities?._id);
            this.form.get('modality')?.disable();
            this._cdr.detectChanges();
        }
        if(this.isView) {
            this.form.get('modality')?.disable();
        }
        this._fetchModalityList();
        this.onChangeModality();
        this._cdr.detectChanges();
    }

    buildForm() {
        const itemsArray = this.form.get('items') as FormArray;
        this.data.forEach((item) => {
            itemsArray.push(
                this.fb.group({
                    laboratory_tests: this.fb.array(
                        item.laboratory_tests.map((value: any) =>
                            new FormControl({ value: value?.checked === 1, disabled: this.isView })
                        )
                    ),
                })
            );
        });
    }

    resetForm() {
        const itemsArray = this.form.get('items') as FormArray;
        itemsArray.clear();
    }

    get items(): FormArray {
        return this.form.get('items') as FormArray;
    }

    asFormArray(control: AbstractControl | null) {
        return control as FormArray;
    }

    private async _fetchModalityList() {
        const response = await lastValueFrom(this._radiologyService.getModalityList());
        if(!response) return;
        this.modalities = response.list;
        this._cdr.detectChanges();
    }

    onChangeModality() {
        const modality_ctr = this.form.get('modality');
        modality_ctr?.valueChanges.pipe(takeUntil(this._destroy)).subscribe(res => {
            if(!res) return;
            this.resetForm();
            this._fetchTestByModality(res);
        });
    }

    private async _fetchTestByModality(modality: any) {
        const response = await lastValueFrom(this._radiologyService.getTestByModality(modality));
        if(!response) return;
        this.data = response.list;
        this.buildForm();
        this._cdr.detectChanges();
    }

    private async _fetchTestModalityByPrecedureID(precedure_id: string, modality: any) {
        const response = await lastValueFrom(this._radiologyService.getTestModalityByPrecedureID(precedure_id, modality));
        if(!response) return;
        this.data = response.list;
        this.buildForm();
        this._cdr.detectChanges();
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
            type_modalities: formValue.modality,
            patient_laboratory_tests: result
        }
        this._dialogRef.close(returnValue);
    }
}
