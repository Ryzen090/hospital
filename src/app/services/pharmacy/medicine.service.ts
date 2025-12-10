import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseDatatable } from '../../types/base-datatable';
import { IMedicine } from '../../types/medicine';
import { ISampleObject } from '../../types/object';
import { IPagination } from '../../types/pagination';
import { Vendor } from '../../types/vendor';
import { BaseCrudService } from '../base-crud.service';

@Injectable({
    providedIn: 'root',
})
export class MedicineListService extends BaseCrudService<IMedicine> {
    constructor() {
        super();
        this.path = '/hospital/inventory-medicine';
    }

    checkExisted(data: {
        name: string;
        _id: string;
    }): Observable<{ exist: true }> {
        return this.httpClientService.getJSON(this.path + '/check-exist/', {
            data,
        });
    }

    // [key in `${string}`]?: number;
    getTypeUnit(
        data: IPagination & {
            excepts?: number[];
        }
    ): Observable<BaseDatatable<ISampleObject>> {
        return this.httpClientService.getJSON(
            `${this.path}/type-inventory-unit`,
            { data }
        );
    }

    getVendor(data: IPagination): Observable<BaseDatatable<Vendor>> {
        return this.httpClientService.getJSON(`${this.path}/vendor`, { data });
    }
}
