import { Injectable } from '@angular/core';
import { Vendor } from '../../types/vendor';
import { BaseCrudService } from '../base-crud.service';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class VendorService extends BaseCrudService<Vendor> {
    constructor() {
        super();
        this.path = '/hospital/vendor';
    }

    getVendorList(data?: any): Observable<Vendor[]> {
        return this.httpClientService.getJSON(`${this.path}`, {
            data,
            isAlertError: true,
            isLoading: true,
        });
    }
    createVendor(data: Vendor): Observable<Vendor> {
        return this.httpClientService.post<Vendor>(`${this.path}`, {
            data,
            isAlertError: true,
            isLoading: true,
        });
    }
    updateVendor(data: Vendor, _id: string): Observable<Vendor> {
        return this.httpClientService.patch<Vendor>(
            `${this.path}/${_id}`,
            {
                data,
                isAlertError: true,
                isLoading: true,
            }
        );
    }
    getVendorById(_id: string): Observable<Vendor> {
        return this.httpClientService.getJSON(`${this.path}/${_id}`);
    }
    deleteVendor(_id: string): Observable<void> {
        return this.httpClientService.deleteJSON(`${this.path}/${_id}`, {
            isAlertError: true,
            isLoading: true,
        });
    }
}
