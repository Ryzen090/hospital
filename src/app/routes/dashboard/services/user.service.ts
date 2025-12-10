import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../services/base-crud.service';
import { User } from '../../../types/user';

@Injectable({
  providedIn: 'root'
})
export class UserService extends BaseCrudService<User> {
  constructor() {
    super()
    this.path = '/user'
  }

}