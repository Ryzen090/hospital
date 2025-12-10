import { ISampleObject } from './object';

export interface IFilter {
    label: string;
    data: ISampleObject[];
    selected?: ISampleObject | null;
    hasSearch: boolean;
}
