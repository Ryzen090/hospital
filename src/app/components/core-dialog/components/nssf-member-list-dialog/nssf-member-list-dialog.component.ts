import { Component, inject, Inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { lastValueFrom, of } from 'rxjs';
import { AgeGenderPipe } from '../../../../pipes/ageGender-pipe.pipe';
import { PatientProfileService } from '../../../../services/hospital/patient-profile.service';
import { IPagination } from '../../../../types/pagination';
import { FormInputComponent } from '../../../form-input/form-input.component';
import { TableTemplateComponent } from '../../../table-template/table-template.component';
import { TableSetup } from '../../../table-template/types/table-setup';
import { CoreDialogData } from '../../types/core-dialog-data';

@Component({
    selector: 'app-nssf-member-list-dialog',
    templateUrl: './nssf-member-list-dialog.component.html',
    styleUrl: './nssf-member-list-dialog.component.scss',
    imports: [
        ReactiveFormsModule,
        FormInputComponent,
        MatDialogModule,
        TableTemplateComponent,
        TranslateModule
    ],
    providers: [
        AgeGenderPipe
    ]
})
export class NssfMemberListDialogComponent<T> implements OnInit {
    private nssfMemberService = inject(PatientProfileService);
    formGroup!: UntypedFormGroup;
    listTable = new TableSetup();
    filter: IPagination = {
        search: '',
        page: 1,
        limit: 10
    };

    constructor(
        private _dialogRef: MatDialogRef<NssfMemberListDialogComponent<T>>,
        private route: ActivatedRoute,
        private router: Router,
        private ageGenderPipe: AgeGenderPipe,
        @Inject(MAT_DIALOG_DATA) private data: CoreDialogData<T>
    ) {
        this.formGroup = new UntypedFormGroup({
            search: new UntypedFormControl(''),
        });

        if (data.componentData) {
            this.formGroup.controls['search'].patchValue(data.componentData.search);
            this._fetchList();
        }
    }

    ngOnInit(): void {
        this._setupListTable();
        this._fetchList();
    }

    private _setupListTable() {
        this.listTable.setup({
            showAction: true,
            showShadow: false,
            dialogTable: true,
            actionHandlers: {
                show_view_btn_if: (element) => false,
                show_choose_btn_if: (elemet) => true
            },
            columns: [
                {
                    colDef: 'upid',
                    title: 'UPID',
                    value: 'upid',
                },
                {
                    colDef: 'patient',
                    title: 'Patient',
                    value:  (element) => `${element.last_name} ${element.first_name}`,
                },
                {
                    colDef: 'id_card',
                    title: 'table.id_card',
                    value: 'id_card',
                },
                {
                    colDef: 'age_gender',
                    title: 'Age/Gender',
                    class: 'text-center',
                    value: (element) => `${this.ageGenderPipe.transform(element.date_of_birth, element.gender)}`,
                },
                {
                    colDef: 'dob',
                    title: 'dob',
                    value: 'date_of_birth',
                    useDatePipe: true,
                },
            ],
        });
    }

    private async _fetchList() {
        const response = await lastValueFrom(this.nssfMemberService.getMany(this.filter));
        if (!response.list) return;
        this.listTable.update({response,  filter: this.filter,});
    }

    onPageChange(event: PageEvent): void {
        this.filter.page = event.pageIndex + 1;
        this.filter.limit = event.pageSize;
        this._fetchList();
    }

    onChoosePatient(data: any) {
        this._dialogRef.close(data);
    }

    // onAddVisit() {
    //     this.router.navigate(['patient-visit', 'waiting-queue', 'form', 'add-visit'], { relativeTo: this.route });
    //     this._dialogRef.close();
    // }
}

