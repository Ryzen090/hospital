export interface IAddress {
    city_provinces?: ICityProvince | number;
    districts?: IDistrict | number;
    communes?: ICommune | number;
    villages?: IVillage | number;
    street?: string;
    house_number?: string;
}

export interface ICityProvince {
    _id?: number;
    name: string;
}

export interface IDistrict {
    _id?: number;
    name: string;
    city_provinces: number;
}

export interface ICommune {
    _id?: number;
    name: string;
    districts: number;
}

export interface IVillage {
    _id?: number;
    name: string;
    communes: number;
}
