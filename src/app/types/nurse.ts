import { Department } from './department';
import { MongoObject } from './mongo-object';
import { ISampleObject } from './object';

interface ICurrentVital {
    systolic: number;
    diastolic: number;
    temperature: number;
    heart_rate: number;
    respiratory_rate: number;
    blood_oxygen_saturation: number;
    weight: number;
    height: number;
    urine_output: string;
    blood_sugar: number;
    type_level_consciousness: ISampleObject | null;
}

export interface INurseAssessment extends MongoObject {
    completed: number;
    current_vital?: Partial<ICurrentVital>;
    departments?: Department;
    hospital_profiles?: string;
    patient_profiles?: string;
    patient_visits?: string;
    status?: number;
    updatedAt?: Date;
    createdAt?: Date;
    patient_assessment_nurses?: ISampleObject | null;
}
