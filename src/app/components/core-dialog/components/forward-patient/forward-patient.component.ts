import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
    NonNullableFormBuilder,
    ReactiveFormsModule,
    Validators,
} from '@angular/forms';
import {
    MAT_DIALOG_DATA,
    MatDialogModule,
    MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { EMPTY, Observable } from 'rxjs';
import { TranslateObjectPipe } from '../../../../pipes/translate-object.pipe';
import { BaseDatatable } from '../../../../types/base-datatable';
import { Department, IDepartmentType } from '../../../../types/department';
import { IForwardPatient } from '../../../../types/patient-visit';
import { ButtonComponent } from '../../../button/button.component';
import { FormInputComponent } from '../../../form-input/form-input.component';
import { FormSelectModule } from '../../../form-select/form-select.module';

interface IDialogData {
    typeDepartmentService: Observable<BaseDatatable<IDepartmentType>>;
    departmentService: Observable<BaseDatatable<Department>>;
}

@Component({
    selector: 'app-forward-patient',
    imports: [
        CommonModule,
        MatDialogModule,
        TranslateModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        FormSelectModule,
        FormInputComponent,
        ButtonComponent,
        TranslateObjectPipe,
    ],
    templateUrl: './forward-patient.component.html',
    styleUrl: './forward-patient.component.scss',
})
export class ForwardPatientComponent implements OnInit {
    private readonly fb = inject(NonNullableFormBuilder);
    readonly dialogRef = inject(MatDialogRef<ForwardPatientComponent>);
    readonly data: IDialogData = inject(MAT_DIALOG_DATA);
    public readonly translate = inject(TranslateService);
    private readonly destroyRef = inject(DestroyRef);

    departments$: Observable<BaseDatatable<Department>> = EMPTY;

    form = this.fb.group({
        type_departments: [null, Validators.required],
        departments: [{ value: null, disabled: true }, Validators.required],
        note: [''],
    });

    typeDepartment: IDepartmentType[] = [];

    ngOnInit(): void {
        if (this.data?.departmentService)
            this.departments$ = this.data.departmentService;

        if (this.data?.typeDepartmentService) {
            this.data.typeDepartmentService
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe(
                    (res: BaseDatatable<IDepartmentType>) =>
                        (this.typeDepartment = res.list)
                );
        }
    }

    onSubmit(): void {
        if (this.form.invalid) return this.form.markAllAsTouched();

        const DATA = this.form.value as unknown as IForwardPatient;
        this.dialogRef.close(DATA);
    }

    onSelectDepartmentType(id: string): void {
        this.form.controls.departments.setValue(null);
        if (this.findDepartmentType(id)?.departments)
            this.form.controls.departments.enable();
        else this.form.controls.departments.disable();
    }

    findDepartmentType(_id: string): IDepartmentType {
        return this.typeDepartment.find((value) => value._id === _id)!;
    }
}
