import { Pipe, PipeTransform } from '@angular/core';
import moment from 'moment';

@Pipe({
  name: 'datePayloadFormat'
})
export class DatePayloadFormatPipe implements PipeTransform {

  transform(value: any, format: string = 'YYYY-MM-DD') {
    if (value) {
        return moment(value).locale('en-US').format(format);

    } else {
        return '-';
    }
  }

}
