import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'isArrayElement'
})
export class IsArrayElementPipe implements PipeTransform {

  transform(value: any): boolean {
    return Array.isArray(value);
  }

}
