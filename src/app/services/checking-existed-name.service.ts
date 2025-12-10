import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
    AbstractControl,
    AsyncValidatorFn,
    ValidationErrors,
} from '@angular/forms';
import {
    catchError,
    debounceTime,
    distinctUntilChanged,
    EMPTY,
    map,
    Observable,
    of,
    switchMap,
    timer,
} from 'rxjs';
import { HttpClientService } from './http-client.service';

interface IExistedData {
    exist: boolean;
    model: string;
}

@Injectable({
    providedIn: 'root',
})
export class CheckingExistedNameService {
    private readonly requestService = inject(HttpClientService);
    private readonly destroyRef = inject(DestroyRef);

    checkExisted(
        apiPath: string,
        name: string,
        params?: { [key: string]: any },
        key?: string
    ): Observable<IExistedData> {
        return this.requestService.getJSON(apiPath, {
            data: { [key || 'name']: name, ...params },
        });
    }

    checkExistedDelay(
        apiPath: string,
        name: string,
        params?: { [key: string]: any },
        key?: string
    ): Observable<IExistedData> {
        return timer(500).pipe(
            switchMap(() => {
                return this.requestService.getJSON<IExistedData>(apiPath, {
                    data: { [key || 'name']: name, ...params },
                });
            })
        );
    }

    /**
     * use checkExistedDelay function directly coz it will delay 500ms to request by using timer() operator
     */
    asyncValidatorCheckExisted(
        apiPath: string,
        params?: { [key: string]: any },
        key?: string
    ): AsyncValidatorFn {
        return (
            control: AbstractControl
        ): Observable<ValidationErrors | null> => {
            const trimmedValue = (control.value && control.value.trim()) || '';

            if (!trimmedValue || !control.touched || !control.dirty) {
                return of(null);
            }

            return this.checkExistedDelay(
                apiPath,
                trimmedValue,
                params,
                key
            ).pipe(
                map((map: IExistedData) =>
                    map.exist ? { existed: true } : null
                ),
                catchError(() => of({ invalid: true })),
                takeUntilDestroyed(this.destroyRef)
            );
        };
    }

    /**
     * listen to form control value change and delay 500ms to request checking existed
     */
    asyncValidatorCheckExistedControlChange(
        apiPath: string,
        params?: { [key: string]: any },
        key?: string
    ): AsyncValidatorFn {
        return (
            control: AbstractControl
        ): Observable<ValidationErrors | null> => {
            const trimmedValue = (control.value && control.value.trim()) || '';
            return trimmedValue && control?.touched && control?.dirty
                ? control.valueChanges.pipe(
                      debounceTime(500),
                      distinctUntilChanged(),
                      switchMap(() =>
                          this.checkExisted(apiPath, trimmedValue, params, key)
                      ),
                      map((map: IExistedData) =>
                          map.exist ? { message: 'msg.existed' } : null
                      ),
                      catchError(() => of({ invalid: true })),
                      takeUntilDestroyed(this.destroyRef)
                  )
                : of(null);
        };
    }
}
