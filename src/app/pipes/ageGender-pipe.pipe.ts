import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ageGender'
})
export class AgeGenderPipe implements PipeTransform {
    private calculateAge(dob: Date): number {
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        return age;
    }

    transform(dob: Date | string, gender: 'male' | 'female'): string {
        const age = this.calculateAge(new Date(dob));
        const genderAbbrev = gender.toLowerCase() === 'male' ? 'M' : 'F';
        return `${age} | ${genderAbbrev}`;
    }
}
