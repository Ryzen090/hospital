import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseDatatable } from '../../types/base-datatable';
import { Department, IDepartmentType } from '../../types/department';
import { IDoctorAssessment } from '../../types/doctor';
import { ISampleObject } from '../../types/object';
import { IForwardPatient, PatientVisit } from '../../types/patient-visit';
import { BaseCrudService } from '../base-crud.service';

@Injectable({
    providedIn: 'root',
})
export class PharmacyPatientVisitService extends BaseCrudService<PatientVisit> {
    constructor() {
        super();
        this.path = '/hospital/patient-pharmacy';
    }

    getFilterData(): Observable<unknown> {
        return this.httpClientService.getJSON(`${this.path}/filter-data`);
    }

    getFilterDataQueueList(): Observable<unknown> {
        return this.httpClientService.getJSON(`${this.path}/queue-list/filter-data`);
    }

    getQueueList(data: any): Observable<any> {
        return this.httpClientService.getJSON(`${this.path}/queue-list`,
            {
                data,
                isAlertError: true,
                isLoading: true,
            }
        )

    }

    save(data: { patient_visits: string }): Observable<PatientVisit> {
        return this.httpClientService.postJSON(this.path, { data });
    }

    getById(
        _id: string,
        data?: { [key: string]: any }
    ): Observable<PatientVisit> {
        return this.httpClientService.getJSON(
            `${this.path}/patient-visit/${_id}`
        );
    }

    closeVisit(_id: string): Observable<PatientVisit> {
        return this.httpClientService.postJSON(
            `${this.path}/${_id}/close-visit`,
            {}
        );
    }

    // **********----------> Doctor <----------********** //
    getPrescriptionDepartment(
        _id: string
    ): Observable<BaseDatatable<ISampleObject>> {
        return this.httpClientService.getJSON(
            `${this.path}/patient-visit/${_id}/department`
        );
    }
    getPrescriptionDepartmentDetail(
        _id: string,
        data: { departments: string }
    ): Observable<IDoctorAssessment> {
        return this.httpClientService.getJSON(
            `${this.path}/patient-visit/${_id}/prescription`,
            { data }
        );
    }

    // **********----------> Forward Patient <----------********** //
    getTypeDepartments(
        _id: string
    ): Observable<BaseDatatable<IDepartmentType>> {
        return this.httpClientService.getJSON(
            `${this.path}/${_id}/forward-patient/type-department`
        );
    }
    getDepartments(_id: string): Observable<BaseDatatable<Department>> {
        return this.httpClientService.getJSON(
            `${this.path}/${_id}/forward-patient/department`
        );
    }
    forwardPatient(
        _id: string,
        data: IForwardPatient
    ): Observable<PatientVisit> {
        return this.httpClientService.patchJSON(
            `${this.path}/${_id}/forward-patient`,
            { data }
        );
    }

}
