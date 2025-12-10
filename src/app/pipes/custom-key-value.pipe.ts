import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customKeyValue'
})
export class CustomKeyValuePipe implements PipeTransform {

    transform(value: Record<string, any> | Map<any, any>): { key: any; value: any }[] {
        if (!value) return [];

        if (value instanceof Map) {
          return Array.from(value, ([key, value]) => ({ key, value }));
        }

        return Object.keys(value).map(key => ({ key, value: value[key] }));
      }

}
