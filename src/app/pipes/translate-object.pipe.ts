import { inject, Pipe, PipeTransform } from '@angular/core';
import { LANG } from '../types/core/lang.enum';
import { UtilService } from '../services/util.service';

@Pipe({
    name: 'translateObject',
})
export class TranslateObjectPipe implements PipeTransform {
    transform(value: any, lang = LANG.EN, kh = "name", en = "name_en") {
        if (value != null) return lang === LANG.EN ? (value[en] || value[kh]) : value[kh]
    }
}
