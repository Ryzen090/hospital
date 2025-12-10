import { Pipe, PipeTransform } from '@angular/core';
import { LANG } from '../types/core/lang.enum';
import { User } from '../types/core/user';
import { IUser } from '../types/user';

@Pipe({
  name: 'empFullName'
})
export class EmpFullNamePipe implements PipeTransform {

  transform(value: IUser, language?: LANG | string): string {
    if(value){
      let names = [];
      if(language == LANG.KM){
        if(value.last_name){
          names.push(value.last_name);
        }

        if(value.first_name){
          names.push(value.first_name);
        }
      }else{
        if(value.last_name){
          names.push(value.last_name);
        }

        if(value.first_name){
          names.push(value.first_name);
        }
      }

      return names.join(' ');

    }

    return '';
  }

}
