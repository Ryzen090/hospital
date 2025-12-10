import { inject, Pipe, PipeTransform } from '@angular/core';
import { RoleCheckerService } from '../services/role-checker.service';

@Pipe({
  name: 'permission'
})
export class PermissionPipe implements PipeTransform {
  private readonly roleCheckerService = inject(RoleCheckerService);

  transform(arr: string[]): boolean {
    const perms: Set<string> = new Set(this.roleCheckerService.GetPermissions() || []);

    if (perms.size === 0) {
      return false;
    }

    return arr.some(permission => perms.has(permission));
  }
}
