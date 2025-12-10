import { IAddress } from './address';
import { IRole } from './core/role';
import { User } from './core/user';
import { IDepartment } from './department';
import { MongoObject } from './mongo-object';
import { ISampleObject } from './object';

export interface IStaffList extends MongoObject {
    first_name: string;
    last_name: string;
    gender: string;
    status: number | string;
    hospital_profiles: string;
    user_credentials: Pick<User, '_id' | 'username'> & {
        roles: Pick<IRole, '_id' | 'name'>;
    };
    createdAt: Date;
    name?: string;
    profile_image: ISampleObject;
    signature_image?: ISampleObject;
    date_of_birth?: string | Date;
    id_card_number: string;
    phone_number?: string;
    email?: string;
    address?: IAddress;
    departments?: IDepartment[];
    is_doctor?: number;
}

export interface ISetStatusStaff {
    status: string;
}
