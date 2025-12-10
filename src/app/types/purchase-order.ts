import { ISampleObject } from './object';

export interface IPurchaseOrder {
    _id: string;
    vendors: ISampleObject;
    date: string | Date;
    expected_received_date: string | Date;
    code_number: string;
    note: string;
    status: number;
    createdAt: string;
    updatedAt: string;
    purchase_order_items: any,
    items: number;
}
