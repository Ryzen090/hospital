import { AsyncPipe } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, EventEmitter, forwardRef, inject, input, Output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, FormControl, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslateModule } from '@ngx-translate/core';
import { debounce, finalize, map, Observable, startWith, timer } from 'rxjs';
import { HttpClientService } from '../../services/http-client.service';


@Component({
    selector: 'app-auto-complete',
    templateUrl: './form-auto-complete.component.html',
    styleUrl: './form-auto-complete.component.scss',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FormAutoCompleteComponent),
            multi: true,
        },
    ],
    imports: [
        FormsModule,
        MatInputModule,
        MatFormFieldModule,
        ReactiveFormsModule,
        MatIconModule,
        TranslateModule,
        MatAutocompleteModule,
        AsyncPipe,
        MatProgressSpinnerModule,
        MatProgressBarModule,
    ],
})
export class FormAutoCompleteComponent implements ControlValueAccessor {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly destroyRef = inject(DestroyRef);
    private httpClientService: HttpClientService = inject(HttpClientService);

    label = input<string>('');
    url = input.required<string>();
    inputControl = new FormControl('');

    prefixIcon = input<string>();
    suffixIcon = input<string>();
    prefixSvgIcon = input<string>('');
    sufixSvgIcon = input<string>('');
    placeholder = input<string>('');

    options: any[] = [];
    filteredOptions?: Observable<any[]>;

    @Output() selectChange = new EventEmitter<string>();

    constructor() {
        this.inputControl.valueChanges
        .pipe(
            startWith(''),
            debounce(value => timer(value ? 400 : 0)),
            takeUntilDestroyed(this.destroyRef)
        )
        .subscribe(value => {
            this.filteredOptions = this.getList({ search: value || '' });
            this.cdr.markForCheck();
        });
    }

    isLoading = false;
    disabled: boolean = false;

    onChange = (value: string) => { };
    onTouched = () => { };

    writeValue(value: string): void {
        this.inputControl.setValue(value, { emitEvent: false });
    }

    registerOnChange(fn: (value: string) => void): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled = isDisabled;
    }

    onOptionSelected(event: MatAutocompleteSelectedEvent) {
        this.onChange(event.option.viewValue);
        this.onTouched();
        this.selectChange.emit(event.option.viewValue);
    }

    onInputChange(event: Event) {
        const value = (event.target as any)?.value;
        this.onChange(value);
        this.onTouched();
        this.selectChange.emit(value);
    }

    getList(payload?: { search: string }) {
        const loadingDelay = 500;
        const loadingTimeout = setTimeout(() => {
            this.isLoading = true;
            this.cdr.markForCheck();
        }, loadingDelay);

        return this.httpClientService.getJSON<any>(this.url(), { data: payload, isAlertError: true, isLoading: false }).pipe(
            map(response => (response?.list || []).map((item: any) => ({ name: item.name }))),
            finalize(() => {
            clearTimeout(loadingTimeout);
            this.isLoading = false;
            this.cdr.markForCheck();
            })
        );
    }
}
