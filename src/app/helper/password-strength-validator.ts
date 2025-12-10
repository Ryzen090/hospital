import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { PASSWORD_REGEX } from './global-variable';

export function passwordStrengthValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        if (!control?.value) {
            return null;
        }

        if (!PASSWORD_REGEX.test(control.value)) {
            return {
                passwordStrength: true,
            };
        }

        return null;
    };
}
