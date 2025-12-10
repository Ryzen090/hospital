import { AbstractControl, ValidatorFn } from '@angular/forms';
import * as moment from 'moment';

export function dateRangeValidator(
    startControlName: string,
    endControlName: string,
    isDateTime: boolean = true,
    sameDate: boolean = false
): ValidatorFn {
    return (formGroup: AbstractControl): { [key: string]: any } | null => {
        const startControl = formGroup.get(startControlName);
        const endControl = formGroup.get(endControlName);

        if (!startControl || !endControl) {
            return null;
        }

        const startValue = startControl.value;
        const endValue = endControl.value;

        if (!startValue || !endValue) {
            return null;
        }

        // Convert to Date objects whether input is Date, Moment, or string
        let startDate = convertToDate(startValue);
        let endDate = convertToDate(endValue);

        if (startDate && endDate) {
            if (sameDate && !isDateTime) {
                startDate = new Date(startDate!.setHours(0, 0, 0, 0));
                endDate = new Date(endDate!.setHours(23, 59, 59, 999));
            }

            if (startDate!.getTime() > endDate!.getTime()) {
                endControl.setErrors({ minDate: true });
                return { dateRange: 'End date must be after start date' };
            }
        }

        // Clear error if valid
        if (endControl.hasError('minDate')) {
            endControl.setErrors(null);
        }

        return null;
    };
}

function convertToDate(value: any): Date | null {
    if (!value) return null;

    // If it's a Moment object
    if (moment.isMoment(value)) {
        return value.toDate();
    }

    // If it's already a Date object
    if (value instanceof Date) {
        return value;
    }

    // If it's a string that can be parsed
    if (typeof value === 'string') {
        const date = new Date(value);
        return isNaN(date.getTime()) ? null : date;
    }

    // If it's a number (timestamp)
    if (typeof value === 'number') {
        return new Date(value);
    }

    return null;
}
