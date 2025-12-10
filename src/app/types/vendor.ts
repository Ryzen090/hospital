import { StatusEnum } from './enums/enum-constant.enum';
import { STATUS } from './enums/status.enum';
import { Address } from './hospital-profile';

export interface Vendor {
    _id?: string;
    name: string;
    name_en: string;
    address?: Address;
    company_phone_number: number;
    code: number;
    profile_image?: File | null;
    sale_person_phone_number: number;
    sale_person_name: string;
    status?: StatusEnum;
}
