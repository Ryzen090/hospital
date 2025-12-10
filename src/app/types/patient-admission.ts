import { Moment } from 'moment';
import { IEmergencyContactService } from './emergency-contact';
import { MongoObject } from './mongo-object';

export interface Admission extends MongoObject {
    _id?: any;
    admission_date: Moment | string | null;
    hospital_beds: string | null;
    patient_visits: string | null;
    emergency_contact: IEmergencyContactService;
}

// export interface IForwardPatient {
//     type_departments: number;
//     departments?: string;
//     note?: string;
// }
