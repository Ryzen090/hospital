import { ISampleObject } from './object';
export interface Service {
    _id: any,
    name: string,
    name_en: string,
    code: string,
    status: number | string;
}

export interface IService
    extends Pick<ISampleObject, 'name' | '_id' | 'name_en' | 'code'> {
    name: string;
}

export interface ISetStatusService {
    status: string;
}
