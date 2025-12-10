import { Pipe, PipeTransform } from '@angular/core';
import { PasswordErrorTypeEnum } from '../../../types/enums/enum-constant.enum';
import { PasswordErrorType } from '../../../types/password';

@Pipe({
    name: 'pwdErrorTypePipe',
})
export class PasswordErrorTypePipe implements PipeTransform {
    transform(value: string, type: PasswordErrorType): boolean {
        if (value) {
            const regexTextCase = /^(?=.*[a-z])(?=.*[A-Z]).+$/;
            const regexSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;
            const regexSpace = /\s/;
            const regexNumber = /[0-9]/;

            const passwordType = PasswordErrorTypeEnum;

            let result!: boolean;

            switch (type) {
                case passwordType.MINLENGTH:
                    result = value.length >= 8;
                    break;

                case passwordType.SPACIAL_CHAR:
                    result = regexSpecialChar.test(value);
                    break;

                case passwordType.TEXT_CASE:
                    result = regexTextCase.test(value);
                    break;

                case passwordType.SPACE:
                    result = !regexSpace.test(value);
                    break;

                case passwordType.NUMBER:
                    result = regexNumber.test(value);
                    break;

                default:
                    break;
            }

            return result;
        } else return false;
    }
}
