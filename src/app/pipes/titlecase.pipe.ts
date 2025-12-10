import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'titleCasePipe',
})
export class TitleCasePipe implements PipeTransform {
    transform(value: string): string {
        if (!value) return '';

        return value
            .split('_') // split by underscores
            .map(
                (word) =>
                    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            ) // title case
            .join(' '); // join with space
    }
}
