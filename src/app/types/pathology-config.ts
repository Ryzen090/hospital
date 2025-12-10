import { LaboratoryTest } from './laboratoryTest';
import { ISampleObject } from './object';
export interface PathologyConfig {
    _id: any,
    name?: string,
    name_en?: string,
    order?: number,
    test?:number,
    status?: number | string;
    laboratory_tests: LaboratoryTest[],
}

export interface IPathologyConfig
    extends Pick<ISampleObject, 'name' | '_id' | 'name_en' | 'code'> {
    name: string;
}

export interface ISetStatusPathologyConfig {
    status: string;
}
