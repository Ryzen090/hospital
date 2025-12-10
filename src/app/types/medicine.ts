import { MongoObject } from './mongo-object';
import { ISampleObject } from './object';

export interface IMedicine extends MongoObject {
    vendors: ISampleObject;
    type_inventory_units: ISampleObject;
    reorder_alert_amount: number;
    status: number;
    name: string;
    conversion_units: IConversionVendor[];
}

export interface IConversionVendor extends MongoObject {
    type_inventory_units: ISampleObject | number;
    conversion_factor: number;
    level: number;
    status: number;
}
