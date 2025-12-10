import { Pipe, PipeTransform } from '@angular/core';
import { Moment } from 'moment';

@Pipe({
    name: 'defaultDateTimePipe',
})
export class DefaultDateTimePipe implements PipeTransform {
    transform(value: Moment | null): boolean {
        if (!value) return true;

        let valueControl = value?.toDate().setHours(0, 0, 0, 0);
        const valueTime = value?.toDate().getTime();

        return valueControl === valueTime;
    }
}
