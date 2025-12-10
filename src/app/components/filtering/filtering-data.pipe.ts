import { Pipe, PipeTransform } from '@angular/core';
import { IFilter } from '../../types/filter';
import { ISampleObject } from '../../types/object';

@Pipe({
    name: 'filteringDataPipe',
})
export class FilteringDataPipe implements PipeTransform {
    /**
     * @param data The object with key-value pairs
     * @param filterKey The string key to use to load the filter cache
     * @returns An array of IFilter objects
     */
    transform(data: object, enabledSearchKey: string[]): IFilter[] {
        const filter: IFilter[] = [];

        // Iterate over each key-value pair in the provided data object
        for (let [key, value] of Object.entries(data)) {
            const payload = (value || []) as ISampleObject[];
            filter.push({
                label: key,
                data: payload,
                selected: null,
                hasSearch: enabledSearchKey.includes(key) && value?.length > 0, // Check if the key is in the enabledSearchKey array
            });
        }

        return filter;
    }
}
