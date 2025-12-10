import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseDatatable } from '../types/base-datatable';
import { IPagination } from '../types/pagination';
import { PatientVisit } from '../types/patient-visit';
import { HttpClientService } from './http-client.service';

@Injectable({
    providedIn: 'root',
})
export class PatientListService {
    private readonly requestService = inject(HttpClientService);

    getConsultPatientList(
        data: IPagination
    ): Observable<BaseDatatable<PatientVisit>> {
        return this.requestService.getJSON<BaseDatatable<PatientVisit>>(
            '/hospital/patient-assessment/queue-list',
            { data }
        );
    }

    getPatientInformationList(data: IPagination): Observable<BaseDatatable<PatientVisit>> {
        return this.requestService.getJSON<BaseDatatable<PatientVisit>>(
            '/hospital/patient-profile',
            { data }
        );
    }
}
