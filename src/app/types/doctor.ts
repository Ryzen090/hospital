import { MongoObject } from './mongo-object';
import { ISampleObject } from './object';
import { IPatientAdmission } from './patient-visit';

export interface IDoctorAssessment extends MongoObject {
    completed: number;
    indication: string;
    physical_examination: string;
    conclusion: string;
    prescription_date: string;
    follow_up_date: string;
    follow_up_note: string;
    prescription_medicines: IPrescriptionMedicine[];
    icd10_diagnoses?: ISampleObject;
    diagnose_detail?: string;
    note?: string;
    patient_admissions?: IPatientAdmission;
}

export interface IPrescriptionMedicine extends MongoObject {
    medicine: string;
    type_medicine_units: ISampleObject;
    type_medicine_timings: ISampleObject;
    type_medicine_routes: ISampleObject;
    day: number;
    morning: number;
    noon: number;
    evening: number;
    night: number;
    note: string;
    status?: number;
    departments?: string;
    total_dosage?: string;
}

