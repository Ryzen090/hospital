import { Pipe, PipeTransform } from '@angular/core';
import { LANG } from '../types/core/lang.enum';

type AgeType = 'age' | 'ageGender';
type Gender = 'male' | 'female';
type DateInput = Date | number | string | null | undefined;

interface PersonData {
    date_of_birth: DateInput;
    gender?: Gender;
}

interface AgeGenderLabels {
    [key: string]: {
        [LANG.KM]: string;
        [LANG.EN]: string;
    };
}

@Pipe({
    name: 'agePipe',
})
export class AgePipe implements PipeTransform {
    private readonly ageLabels: Record<LANG, string> = {
        // [LANG.KM]: 'ឆ្នាំ',
        [LANG.KM]: 'Y',
        [LANG.EN]: 'Y',
    };

    private readonly genderLabels: AgeGenderLabels = {
        male: {
            // [LANG.KM]: 'ប',
            [LANG.KM]: 'M',
            [LANG.EN]: 'M',
        },
        female: {
            [LANG.KM]: 'F',
            [LANG.EN]: 'F',
        },
    };

    /**
     * Transforms a date of birth into an age string.
     *
     * The `data` parameter can be either a Date object or a string representing a
     * date, or an object with a `date_of_birth` property.
     */
    transform(
        data: DateInput | PersonData,
        lang: LANG | string = LANG.EN,
        ageType: AgeType = 'age'
    ): string | null {
        if (!data) {
            return null;
        }

        try {
            const isPersonData =
                typeof data === 'object' && 'date_of_birth' in data;
            const dob = isPersonData ? data.date_of_birth : data;
            const age = this.calculateAge(dob);

            if (age === null) {
                return null;
            }

            if (ageType === 'ageGender' && isPersonData && data.gender) {
                const genderSymbol =
                    this.genderLabels[data.gender]?.[lang as LANG] ?? '';
                return `${age}${this.ageLabels[lang as LANG]}-${genderSymbol}`;
            }

            return age;
        } catch (error) {
            console.error('Error calculating age:', error);
            return null;
        }
    }

    private calculateAge(dob: DateInput): string | null {
        if (!dob) {
            return null;
        }

        const birthDate = dob instanceof Date ? dob : new Date(dob);

        if (isNaN(birthDate.getTime())) {
            return null;
        }

        const today = new Date();
        if (birthDate > today) {
            return null;
        }

        let age = today.getFullYear() - birthDate.getFullYear();
        const hasBirthdayOccurred = this.hasBirthdayOccurredThisYear(
            birthDate,
            today
        );

        if (!hasBirthdayOccurred) age--;

        return age.toString();
    }

    /**
     * Determines if the person's birthday has occurred this year.
     *
     * @param birthDate The person's birthday.
     * @param today The current date.
     * @returns true if the person has had their birthday this year, false otherwise.
     */
    private hasBirthdayOccurredThisYear(birthDate: Date, today: Date): boolean {
        const currentMonth = today.getMonth();
        const birthMonth = birthDate.getMonth();

        /**
         * If the current month is later than the birthday month, then the birthday has
         * occurred this year.
         */
        if (currentMonth > birthMonth) {
            return true;
        }

        /**
         * If the current month is the same as the birthday month, then we need to check
         * if the current day is after the birthday day.
         */
        if (currentMonth === birthMonth) {
            return today.getDate() >= birthDate.getDate();
        }

        /**
         * If the current month is before the birthday month, then the birthday has not
         * occurred this year.
         */
        return false;
    }
}
