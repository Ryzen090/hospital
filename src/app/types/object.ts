export interface ISampleObject {
  _id?: number | string | null;
  status?: number;
  code?: string | number;
  name: string;
  name_en?: string;
  createdAt?: Date;
  updatedAt?: Date;
  description?: string;
  image?: string;
}
