import { Component, inject, Inject } from '@angular/core';
import { PatientDetailCardComponent } from '../../../../patient-detail-card/patient-detail-card.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CoreDialogData } from '../../../types/core-dialog-data';
import { ButtonComponent } from '../../../../button/button.component';
import { PatientVisitService } from '../../../../../services/hospital/patient-visit.service';
import { lastValueFrom } from 'rxjs';
import { Router } from '@angular/router';
import { SnackbarService } from '../../../../../services/snackbar.service';
import { TranslateModule } from '@ngx-translate/core';
import { NSSFVisitService } from '../../../../../services/hospital/nssf-visit.service';

@Component({
    selector: 'app-patient-existed-dialog',
    imports: [PatientDetailCardComponent, ButtonComponent, MatDialogModule, TranslateModule],
    templateUrl: './patient-existed-dialog.component.html',
    styleUrl: './patient-existed-dialog.component.scss',
})
export class PatientExistedDialogComponent<T> {
    private patienVisitService = inject(PatientVisitService);
    private _nssfService = inject(NSSFVisitService);
    data: any;
    constructor(
        private _snackbarService: SnackbarService,
        private router: Router,
        private _dialogRef: MatDialogRef<PatientExistedDialogComponent<T>>,
        @Inject(MAT_DIALOG_DATA) private inject_data: CoreDialogData<T>
    ) {
        this.data = inject_data.componentData;
    }

    private get dataJson() {
        return {
            patient_profiles: this.data?.inject_data?.patient_profiles?._id,
            type_patients: this.data?.inject_data?.type_patients?._id,
            type_visit_cases: this.data?.inject_data?.type_visit_cases?._id,
            type_departments: this.data?.inject_data?.type_departments?._id,
            force_create: true,
            departments: this.data?.inject_data?.departments?._id,
            note: this.data?.inject_data?.note,
        }
    }

    async onCloseCreateNew() {
        if(this.data?.inject_data?.nssf_visit_form) {
            await lastValueFrom(this._nssfService.createNssfVisit(this.data?._id, this.dataJson));
            this._snackbarService.success({ message: 'success' });
        } else {
            await lastValueFrom(this.patienVisitService.create(this.dataJson));
            this._snackbarService.success({ message: 'success' });
        }
        this.router.navigate(['/receptionist/patient-visit/list']);
        this._dialogRef.close();
    }
}
