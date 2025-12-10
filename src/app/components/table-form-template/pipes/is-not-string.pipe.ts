import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'isNotString'
})
export class IsNotStringPipe implements PipeTransform {
    transform(value: any): value is string {
        return typeof value != 'string';
    }
}
