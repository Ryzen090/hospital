import { inject, Injectable } from '@angular/core';
import { RoleEnum } from '../types/enums/enum-constant.enum';
import { LocalStorageEnum } from '../types/enums/local-storage.enum';
import { AuthService } from './auth.service';
import { LocalStorageService } from './local-storage.service';

@Injectable({
    providedIn: 'root',
})
export class RoleCheckerService {
    private readonly localStorageService = inject(LocalStorageService);
    private readonly authService = inject(AuthService);

    public m_roles: number | null = null;
    public roles = RoleEnum;

    private permissions: string[] = [];

    constructor() {
        this.authService.authChange$.subscribe((isAuth) => {
            if (isAuth) {
                this.permissions = this.localStorageService.getArray(
                    LocalStorageEnum.permissions
                );
            }
        });
    }

    SetPermissions(permissions: string[]) {
        this.permissions = [];
        this.permissions = permissions;
    }

    GetPermissions(): string[] {
        if (!this.permissions || this.permissions.length < 1) {
            this.permissions = this.localStorageService.getArray(
                LocalStorageEnum.permissions
            );
        }
        return this.permissions;
    }
}
