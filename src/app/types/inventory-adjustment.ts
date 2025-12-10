import { enumAdjustmentStatus } from './enums/enum-constant.enum';
import { MongoObject } from './mongo-object';
import { ISampleObject } from './object';

export interface IInventoryAdjustmentItem extends MongoObject{
    inventory_medicine: ISampleObject;
    adjustment_type: 'increment' | 'decrement';
    unit: ISampleObject | number;
    adjust_qty: number;
    qty_on_hand_base?: number;
    total_qty_base?: number;
    sub_total?: number;
}

export interface IInventoryAdjustment extends MongoObject {
    hospital_profiles?: string;
    vendors: ISampleObject;
    date: string | Date;
    note?: string;
    status?: enumAdjustmentStatus;
    adjustment_items: IInventoryAdjustmentItem[];
}
