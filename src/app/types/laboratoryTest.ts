export interface LaboratoryTest{
    name: string,
    order: number,
    ref_range_from?: number,
    ref_range_to?: number,
    unit?: string,
    status?: number | string,
    _id?: string,
}