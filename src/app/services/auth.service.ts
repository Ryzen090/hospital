import { Injectable } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { LocalStorageEnum } from '../types/enums/local-storage.enum';
import { Login } from '../types/login';
import { IUser, User } from '../types/user';
import { UserToken } from '../types/user-token';
import { HttpClientService } from './http-client.service';
import { LocalStorageService } from './local-storage.service';
@Injectable({
    providedIn: 'root',
})
export class AuthService {
    authChange$: BehaviorSubject<boolean>;
    title: string = '';
    isAuth: boolean;
    userId: string | null;
    forceChangePassword;

    private refreshTokenPath = '/auth/user/renew-token';
    constructor(
        private router: Router,
        private httpClientService: HttpClientService,
        private localStorageService: LocalStorageService
    ) {
        this.authChange$ = new BehaviorSubject<boolean>(this._isAuth);
        this.isAuth = this._isAuth;
        this.userId = this._userId;
        this.forceChangePassword = this._forceChangePassword;
        this.router.events.subscribe((event) => {
            if (event instanceof NavigationStart) {
                if (this.isAuth != this._isAuth) {
                    this.markStatusChange();
                }
            }
        });
    }

    login(data: Login) {
        return this.httpClientService
            .postJSON<{ user: User } & UserToken>('/auth/user/login', {
                data,
                isLoading: true,
            })
            .pipe(
                map((res) => {
                    this.localStorageService.set(
                        LocalStorageEnum.Token,
                        res.token
                    );
                    this.localStorageService.set(
                        LocalStorageEnum.RefreshToken,
                        res.refresh_token
                    );
                    this.localStorageService.set(
                        LocalStorageEnum.UserId,
                        res.user._id!
                    );
                    this.localStorageService.set(
                        LocalStorageEnum.ForceChangePassword,
                        !!res.user.forceChangePassword ? '1' : ''
                    );
                    this.markForceChangePasswordChange();
                    this.markStatusChange();
                    return res;
                })
            );
    }

    refreshToken() {
        return this.httpClientService.postJSON<UserToken>(
            this.refreshTokenPath,
            {}
        );
    }

    isRefreshTokenUrl(url: string) {
        return url == this.httpClientService.getUrl(this.refreshTokenPath);
    }

    logout() {
        this.localStorageService.delete(LocalStorageEnum.Token);
        this.localStorageService.delete(LocalStorageEnum.RefreshToken);
        this.localStorageService.delete(LocalStorageEnum.UserId);
        this.markStatusChange();
        this.router.navigateByUrl('/login');
    }

    getProfile() {
        return this.httpClientService.getJSON<User>('/auth/profile').pipe(
            map((user) => {
                this.localStorageService.set(
                    LocalStorageEnum.ForceChangePassword,
                    !!user.forceChangePassword ? '1' : ''
                );
                this.markForceChangePasswordChange();
                return user;
            })
        );
    }

    changePassowrd(oldPassword: string, newPassword: string) {
        return this.httpClientService
            .postJSON('/auth/password', {
                data: { password: oldPassword, newPassword: newPassword },
                isAlertError: true,
                isLoading: true,
            })
            .pipe(
                map((res) => {
                    this.localStorageService.set(
                        LocalStorageEnum.ForceChangePassword,
                        ''
                    );
                    this.markForceChangePasswordChange();
                    return res;
                })
            );
    }

    private markForceChangePasswordChange() {
        this.forceChangePassword = this._forceChangePassword;
        if (this.forceChangePassword) {
            this.router.navigateByUrl('/change-password');
        }
    }

    private markStatusChange() {
        this.isAuth = this._isAuth;
        this.userId = this._userId;
        this.forceChangePassword = this._forceChangePassword;
        this.authChange$.next(this._isAuth);
    }

    private get _isAuth(): boolean {
        return this.localStorageService.get(LocalStorageEnum.Token) ||
            this.localStorageService.get(LocalStorageEnum.RefreshToken)
            ? true
            : false;
    }

    private get _userId(): string | null {
        return this.localStorageService.get(LocalStorageEnum.UserId);
    }

    private get _forceChangePassword(): boolean {
        return !!this.localStorageService.get(
            LocalStorageEnum.ForceChangePassword
        );
    }

    getUserInfo() {
        return this.httpClientService.getJSON<IUser>('/auth/user/info');
    }
}
