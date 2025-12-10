import { ISampleObject } from './object';
export interface Department {
    _id: any;
    name: string;
    name_en: string;
    code: string;
    status: number | string;
}

export interface IDepartment
    extends Pick<ISampleObject, 'name' | '_id' | 'name_en' | 'code'> {
    name: string;
}

export interface ISetStatusDepartment {
    status: string;
}

export interface IDepartmentType extends ISampleObject {
    departments?: number;
}
