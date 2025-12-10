import { BaseDatatable } from '../../../types/base-datatable';
import { NationalityObject } from '../../../types/nationality-object';
import { HttpClientService } from './../../../services/http-client.service';
import { Injectable, inject } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class FormAddressService<T> {
    protected path: string = '/shared/address';
    protected httpClientService: HttpClientService = inject(HttpClientService);

    getProvinces() {
        const url = `${this.path}/city-province`;
        return this.httpClientService.getJSON<BaseDatatable<T>>(url, { isAlertError: true, isLoading: true });
    }

    getDistricts(data?: { city_provinces: number }) {
        const url = `${this.path}/district`;
        return this.httpClientService.getJSON<BaseDatatable<T>>(url, { data, isAlertError: true, isLoading: true });
    }

    getCommunes(data?: { districts: number }) {
        const url = `${this.path}/commune`;
        return this.httpClientService.getJSON<BaseDatatable<T>>(url, { data, isAlertError: true, isLoading: true });
    }

    getvillages(data?: { communes: number }) {
        const url = `${this.path}/village`;
        return this.httpClientService.getJSON<BaseDatatable<T>>(url, { data, isAlertError: true, isLoading: true });
    }

    getNationalites() {
        const url = `${this.path}/nationality`;
        return this.httpClientService.getJSON<BaseDatatable<NationalityObject>>(url, { isAlertError: true, isLoading: true });
    }
}
