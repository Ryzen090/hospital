import { MongoObject } from './mongo-object';
export interface IEmergencyContactService  extends MongoObject{
    name: string | null;
    relationship: string | null;
    phone_number?: string | null;
}
