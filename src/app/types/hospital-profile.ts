import { BusinessDays } from './business-days';
import EnumConstant, { StatusEnum } from './enums/enum-constant.enum';
import { HospitalStatus } from './enums/hospital-status.enum';
import { MongoObject } from './mongo-object';

export interface HospitalProfile extends MongoObject {
    id?: string;
    code?: string;
    name?: string;
    name_en?: string;
    phone_number?: string;
    type_hospitals?: HospitalType;
    status?: HospitalStatus;
    type_hospital_levels?: ILevel;
    type_package_levels?:ILevel;
    email?: string;
    website?: string;
    address?: Address;
    profile_image?: File | null;
    always_open?: number;
    business_days:BusinessDays[]
}
export interface LocationEntity {
    code: number;
    name: string;
    name_en: string;
    _id: number;
}
export interface Address {
    city_provinces: LocationEntity;
    districts: LocationEntity;
    communes: LocationEntity;
    villages: LocationEntity;
    street?: string;
    house_number?: string;
}
export interface HospitalType {
    _id: number;
    name: string;
    name_en: string;
}
export interface ILevel {
    code:number;
    _id: number;
    name: string;
    name_en: string;
}
