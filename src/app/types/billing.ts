import { ICurrency } from './enums/currency';
import { MongoObject } from './mongo-object';
import { ISampleObject } from './object';
import { PatientVisit } from './patient-visit';
import { IStaffList } from './staff';

export interface IInvoice extends MongoObject {
    invoice_number: string;
    issue_date: Date;
    type_patients: ISampleObject;
    status: number;
    create_by: IStaffList;
    type_currencies: ICurrency;
    total_payment: number;
    patient_billing_items: Array<IBillingItem & IBillingPrice>;
}

export type IPatientBilling = PatientVisit & IInvoice;

export interface ITypeBillingItem
    extends Pick<ISampleObject, '_id' | 'status' | 'name'> {
    order: number;
    selection: number;
    input: number;
}

export interface IBillingItem extends MongoObject {
    medicine: string;
    type_medicine_units?: ISampleObject;
    name: string;
    name_en?: string;
    quantity: number;
}

export interface IBillingPrice {
    type_billing_items?: ITypeBillingItem;
    sub_total: number;
    price: number;
    discount_amount?: number;
    discount_percent?: number;
    discount?: number | string;
    item_name: string;
    quantity?: number;
}

export interface ICreationBilling {
    type_billing_items: ITypeBillingItem;
    patient_billing_items: IBillingItem;
}
