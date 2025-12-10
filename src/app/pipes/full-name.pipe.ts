import { Pipe, PipeTransform } from '@angular/core';
import { LANG } from '../types/core/lang.enum';

@Pipe({
    name: 'fullName',
})
export class FullNamePipe implements PipeTransform {
    transform(value: any, language?: LANG | string): string {
        if (!value) return '';

        const names: string[] = [];

        // Khmer
        if (language === LANG.KM) {
            if (value.last_name_kh || value.last_name) {
                names.push(value.last_name_kh || value.last_name);
            }
            if (value.first_name_kh || value.first_name) {
                names.push(value.first_name_kh || value.first_name);
            }
        } 
        // English or default
        else {
            if (value.last_name_en || value.last_name) {
                names.push(value.last_name_en || value.last_name);
            }
            if (value.first_name_en || value.first_name) {
                names.push(value.first_name_en || value.first_name);
            }
        }

        return names.join(' ');
    }
}
