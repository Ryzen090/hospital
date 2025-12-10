import { MongoObject } from "./mongo-object";

export interface PatientProfile extends MongoObject {
    last_name: string | null,
    first_name: string | null,
    gender: string | null,
    nationality: any | null,
    phone_number: string | null,
    place_of_birth: string | null,
    date_of_birth: string | null,
    address: {
        city_provinces: number,
        districts: number,
        communes: number,
        villages: number,
        house_number: string,
        street: string,
        // detail: string,
    }
    profile_image: File | null,
    age?: string;
    nssf_id?: string | null,
    upid?: string;
    nssf_ben_id?: string;
}
