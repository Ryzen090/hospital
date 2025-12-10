import { Department } from './department';
import { MongoObject } from './mongo-object';
import { ISampleObject } from './object';
import { PatientProfile } from './patient-profile';

export interface PatientVisit extends MongoObject {
    patient_profiles: PatientProfile | null;
    departments?: Department | null;
    type_third_party_administrators?: number | null;
    type_visit_cases: ISampleObject | null;
    force_create?: boolean | null;
    NOTE?: string | null;
    visit_date?: Date;
    visit_code?: string;
    queue_number?: string;
    status?: any;
    patient_visits?: string;
    type_patients?: ISampleObject;
    admission_status?: number;
    is_nssf?: boolean;
}

export interface IForwardPatient {
    type_departments: number;
    departments?: string;
    note?: string;
}

export interface IPatientAdmission extends MongoObject {
    admission_date: string;
    discharge_date: string;
    type_discharge_conditions?: ISampleObject | number;
}
