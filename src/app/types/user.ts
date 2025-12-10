import { MongoObject } from './mongo-object';

export interface User extends MongoObject {
    username: string;
    password?: string;
    firstNameEn: string;
    lastNameEn: string;
    firstNameKh: string;
    lastNameKh: string;
    phone: string;
    email?: string;
    forceChangePassword?: boolean;
}

export interface IUser {
    _id?: string;
    phone_number?: string;
    first_name: string;
    last_name: string;
    email?: string;
    gender: string;
    role_id?: string;
    password?: string;
    titles?: {
        title: string;
        _id: string;
    };
    profile_image: string;
    token?: string;
    refresh_token?: string;
    roles?: {
        role_name: string;
        status: number;
        _id: number;
        permissions?: string[];
    };
    role?: string;
    user_credentials?: UserAuth;
}

export interface UserAuth extends MongoObject {
    username: string;
    roles: IRoles;
}


export interface IRoles extends MongoObject {
    name: string;
    createdAt?: Date;
    permissions?: string[];
    status?: 1;
    updatedAt?: Date;
    access_level_type?: number;
  }
