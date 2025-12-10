import { LaboratoryTest } from './laboratoryTest';
import { ISampleObject } from './object';

export interface RadiologyConfig {
    _id: any;
    name?: string;
    name_en?: string;
    type_modalities?: TypeModality;
    order?: number;
    test?: number;
    status?: number | string;
    laboratory_tests: LaboratoryTest[];
}

export interface IRadiologyConfig
    extends Pick<ISampleObject, 'name' | '_id' | 'name_en' | 'code'> {
    name: string;
}

export interface ISetStatusRadiologyConfig {
    status: string;
}
export interface TypeModality {
    _id: number;
    name: string;
}

