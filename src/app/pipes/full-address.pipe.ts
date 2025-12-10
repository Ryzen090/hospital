import { inject, Pipe, PipeTransform } from '@angular/core';
import { IAddress } from '../types/address';
import { LANG } from '../types/core/lang.enum';
import { TranslateObjectPipe } from './translate-object.pipe';

@Pipe({
    name: 'fullAddress',
})
export class FullAddressPipe implements PipeTransform {
    private translate = inject(TranslateObjectPipe, { skipSelf: true });

    transform(value: IAddress, lang: string): string {
        if (value && Object.values(value).some((x) => x)) {
            let house: string = value?.house_number
                ? `House No.${value.house_number}, `
                : '';
            let street: string = value?.street
                ? `Street ${value.street}, `
                : '';
            let village: string = value?.villages
                ? `${this.translate.transform(value.villages, lang as LANG)}, `
                : '';
            let commune: string = value?.communes
                ? `${this.translate.transform(value.communes, lang as LANG)}, `
                : '';
            let district: string = value?.districts
                ? `${this.translate.transform(value.districts, lang as LANG)}, `
                : '';
            let province: string = value?.city_provinces
                ? `${this.translate.transform(value.city_provinces, lang as LANG)}`
                : '';

            return `${house} ${street} ${village} ${commune} ${district} ${province}`;
        }
        return '';
    }
}
