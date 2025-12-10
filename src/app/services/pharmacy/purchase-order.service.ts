import { Injectable } from '@angular/core';
import { BaseCrudService } from '../base-crud.service';
import { IPurchaseOrder } from '../../types/purchase-order';
import { IPagination } from '../../types/pagination';
import { Vendor } from '../../types/vendor';
import { BaseDatatable } from '../../types/base-datatable';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class PurchaseOrderService extends BaseCrudService<IPurchaseOrder> {
    constructor() {
        super();
        this.path = '/hospital/purchase-order';
    }

    getVendor(data: IPagination): Observable<BaseDatatable<Vendor>> {
        return this.httpClientService.getJSON(`${this.path}/vendor`, { data });
    }
}
