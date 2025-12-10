import { Component, DestroyRef, Inject, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import {
    MAT_DIALOG_DATA,
    MatDialogModule,
    MatDialogRef,
} from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { Params } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AgePipe } from '../../../../../pipes/age.pipe';
import { HttpClientService } from '../../../../../services/http-client.service';
import { LANG } from '../../../../../types/core/lang.enum';
import { IPagination } from '../../../../../types/pagination';
import { PatientVisit } from '../../../../../types/patient-visit';
import { FilteringComponent } from '../../../../filtering/filtering.component';
import { TableTemplateComponent } from '../../../../table-template/table-template.component';
import { TableSetup } from '../../../../table-template/types/table-setup';
import { CoreDialogData } from '../../../types/core-dialog-data';

@Component({
    selector: 'app-patient-dialog',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        FilteringComponent,
        MatDialogModule,
        TableTemplateComponent,
    ],
    templateUrl: './patient-dialog.component.html',
    styleUrl: './patient-dialog.component.scss',
    providers: [AgePipe],
})
export class PatientDialogComponent<T> implements OnInit {
    listTable = new TableSetup();

    private params: IPagination = {
        page: 1,
        limit: 10,
        search: '',
    };

    private route!: string;

    constructor(
        private _dialogRef: MatDialogRef<PatientDialogComponent<T>>,
        @Inject(MAT_DIALOG_DATA) private data: CoreDialogData<T>,
        private destroyRef: DestroyRef,
        private agePipe: AgePipe,
        private translate: TranslateService,
        private httpService: HttpClientService
    ) {
        const { route } = this.data.componentData;
        this.route = route;
    }

    ngOnInit(): void {
        this._setupListTable();

        if (this.route) {
            this._fetchList();
        }
    }

    private _setupListTable() {
        this.listTable.setup({
            showAction: true,
            showShadow: false,
            dialogTable: true,
            actionHandlers: {
                show_view_btn_if: (element) => false,
                show_choose_btn_if: (element) => true,
            },
            columns: [
                {
                    colDef: 'upid',
                    title: 'UPID',
                    value: 'patient_profiles.upid',
                },
                {
                    colDef: 'patient',
                    title: 'Patient',
                    value: 'patient_profiles',
                },
                {
                    colDef: 'id_card',
                    title: 'table.id_card',
                    value: 'patient_profiles.id_card_number',
                },
                {
                    colDef: 'dob',
                    title: 'table.date_of_birth',
                    value: 'patient_profiles.date_of_birth',
                    useDatePipe: true,
                },
                {
                    colDef: 'age_gender',
                    title: 'table.age',
                    value: (element) => {
                        return `${this.agePipe.transform(
                            element.patient_profiles,
                            this.translate.currentLang as LANG,
                            'ageGender'
                        )}`;
                    },
                },
            ],
        });
    }

    private _fetchList() {
        this.httpService
            .getJSON(this.route, { data: this.params })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: (response) => {
                    this.listTable.update({ response });
                },
            });
    }

    onPageChange(event: PageEvent): void {
        this.params.page = event.pageIndex + 1;
        this.params.limit = event.pageSize;
        this._fetchList();
    }

    onChoosePatient(data: any) {
        let patientData = data as PatientVisit;
        this._dialogRef.close(patientData);
    }

    onSearch(param: Params): void {
        this.params = {
            ...this.params,
            ...param,
        };
        this._fetchList();
    }
}
