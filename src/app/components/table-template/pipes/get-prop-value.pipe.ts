import { OnDestroy, Pipe, PipeTransform } from '@angular/core';
import { TranslateObjectPipe } from '../../../pipes/translate-object.pipe';
import { LANG } from '../../../types/core/lang.enum';
import { TranslateService, LangChangeEvent } from '@ngx-translate/core';
import { Subject, takeUntil } from 'rxjs';

@Pipe({
    name: 'getPropValue'
})
export class GetPropValuePipe implements PipeTransform, OnDestroy {
    lang: LANG;
    readonly LANG = LANG;
    private destroy = new Subject<void>();
    constructor(
        private transObj: TranslateObjectPipe,
        private translate: TranslateService,
    ) {
        this.lang = this.translate.currentLang as LANG;
        this.translate.onLangChange.pipe(takeUntil(this.destroy)).subscribe((event: LangChangeEvent) => {
            this.lang = event.lang as LANG;
        });
    }

    transform(element: any, value: string | ((element: any) => any)) {
        // Determine if the value is a function
        if (typeof value === 'function') {
            return value(element);
        }

        const field = value.split('.').reduce((obj: any, key: any) => obj?.[key], element);
        if (typeof field === 'object' && field !== null) {
            if (field.name || field.name_en) {
                return this.transObj.transform(field);

            } else if (field.desc_kh || field.desc_en) {
                return this.transObj.transform(field, this.lang, 'desc_kh', 'desc_en');

            } else if (field.first_name || field.last_name) {
                return `${field.last_name} ${field.first_name}`;

            } else {
                return field;
            }
        }

        return field;
    }

    ngOnDestroy(): void {
        this.destroy.next();
        this.destroy.complete();
    }

}
