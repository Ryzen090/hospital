import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'time',
})
export class TimePipe implements PipeTransform {
    transform(value: number | null | undefined): string {
        if (value == null || isNaN(value)) {
            return '';
        }

        const hours = Math.floor(value / 60);
        const minutes = value % 60;
        const period = hours >= 12 ? 'PM' : 'AM';
        const adjustedHours = hours % 12 === 0 ? 12 : hours % 12;
        const paddedHours = adjustedHours.toString().padStart(2, '0');

        const paddedMinutes = minutes.toString().padStart(2, '0');
        return `${paddedHours}:${paddedMinutes} ${period}`;
    }
}
