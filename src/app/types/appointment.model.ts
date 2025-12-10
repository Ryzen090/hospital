import { Department } from './department';
import { IDoctorAssessment } from './doctor';
import { MongoObject } from './mongo-object';
import { ISampleObject } from './object';
import { PatientProfile } from './patient-profile';

export interface IAppointment extends MongoObject {
    patient_assessment_doctors: string;
    appointment_date: string;
    departments: Department;
    doctors: IDoctorAssessment;
    patient_profiles?: PatientProfile;
    patient?: PatientProfile;
    status: ISampleObject & { color_code: string };
    type_appointments: ISampleObject;
    note?: string;
    type_departments: ISampleObject;
}
