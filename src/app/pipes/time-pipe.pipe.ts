import { ChangeDetectorRef, Pipe, PipeTransform } from '@angular/core';
import moment from 'moment';
import { UtilService } from '../services/util.service';
import { LANG } from '../types/core/lang.enum';

// const mom = moment();
export const KHMER_NUMBER = [
    '\u17E0',
    '\u17E1',
    '\u17E2',
    '\u17E3',
    '\u17E4',
    '\u17E5',
    '\u17E6',
    '\u17E7',
    '\u17E8',
    '\u17E9',
];

@Pipe({
    name: 'timePipe',
    pure: false,
})
export class TimePipe implements PipeTransform {
    transform(value?: any) {
        const utcDate = new Date(value);
        let options: any = {
            timeZone: 'Asia/Phnom_Penh',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        };

        const formattedTime = utcDate.toLocaleString('en-US', options);
        return formattedTime;
    }
}
