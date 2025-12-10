import { ChangeDetectorRef, Component, DestroyRef, EventEmitter, forwardRef, inject, input, Output } from '@angular/core';
import { NG_VALUE_ACCESSOR, FormsModule, ReactiveFormsModule, ControlValueAccessor, FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { TranslateObjectPipe } from '../../pipes/translate-object.pipe';
import { HttpClientService } from '../../services/http-client.service';
import { debounce, finalize, map, startWith, switchMap, timer } from 'rxjs';
import { MatSelectModule } from '@angular/material/select';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ContainerSmoothScrollDirective } from '../../directives/container-smooth-scroll.directive';
import { Pagination } from '../../types/class/pagination';
import { ScrollStatus } from 'smooth-scrollbar/interfaces';

@Component({
    selector: 'app-select-filter',
    templateUrl: './form-select-filter.component.html',
    styleUrl: './form-select-filter.component.scss',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FormSelectFilterComponent),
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
        MatSelectModule,
        TranslateObjectPipe,
        MatProgressSpinnerModule,
        ContainerSmoothScrollDirective,
    ],

})
export class FormSelectFilterComponent implements ControlValueAccessor {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly destroyRef = inject(DestroyRef);
    private httpClientService: HttpClientService = inject(HttpClientService);

    label = input<string>('');
    prefixIcon = input<string>();
    suffixIcon = input<string>();
    prefixSvgIcon = input<string>('');
    sufixSvgIcon = input<string>('');
    placeholder = input<string>('');

    url = input.required<string>();
    viewValue = input<string>('');

    result: any[] = [];
    pagination: Pagination = new Pagination(1, 10);
    @Output() selectionChange: EventEmitter<string> = new EventEmitter();

    isLoading = false;
    disabled: boolean = false;
    selectControl = new FormControl<string | null>(null);
    inputControl = new FormControl<string | null>(null);

    constructor() {
        const result = this.inputControl.valueChanges.pipe(
            startWith(''),
            debounce(value => timer(value ? 400 : 0)),
            switchMap(value => {
                this.pagination.page = 1;
                return this.getList({ search: value || '', page: this.pagination.page, limit: this.pagination.limit }).pipe(
                    map(options => options),
                    finalize(() => this.cdr.markForCheck())
                )
            }),
            takeUntilDestroyed(this.destroyRef)
        );

        result.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(options => {
            this.result = options;
            this.cdr.markForCheck();
        });
    }

    value: string | null = null;
    selectedValue: any = null;

    onChange: (value: any) => void = () => { };
    onTouched: () => void = () => { };

    writeValue(value: string | null): void {
        this.value = value;
        this.selectControl.setValue(value, { emitEvent: false });
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    setDisabledState?(isDisabled: boolean): void {
        this.disabled = isDisabled;
        if (this.disabled && this.selectControl.enabled) {
            this.selectControl.disable({ emitEvent: false });

        } else {
            this.selectControl.enable({ emitEvent: false });
        }
    }

    onOptionSelected(value: any) {
        this.value = value._id;
        this.selectedValue = value;
        this.inputControl.reset('', { emitEvent: false });
        this.selectionChange.emit(this.selectedValue);

        this.onChange(this.value);
        this.onTouched();
    }

    getList(payload?: { search: string, page: number, limit: number }, delay: number = 500) {
        const loadingDelay = delay;
        const loadingTimeout = setTimeout(() => {
            this.isLoading = true;
            this.cdr.markForCheck();
        }, loadingDelay);

        return this.httpClientService.getJSON<any>(this.url(), { data: payload, isAlertError: true, isLoading: false }).pipe(
            map(response => {
                this.pagination.total = response?.pagination?.total || 0;
                return response?.list || []
            }),
            finalize(() => {
                clearTimeout(loadingTimeout);
                this.isLoading = false;
                this.cdr.markForCheck();
            })
        );
    }

    onListScroll(scroll: ScrollStatus) {
        if (this.isLoading || this.pagination.total == this.result.length) return;
        if ((scroll.offset.y / scroll.limit.y) * 100 >= 80) {
            this.pagination.page++;

            const result = this.getList({ search: this.inputControl?.value || '', page: this.pagination.page, limit: this.pagination.limit }, 0);
            result.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((response: any) => {
                this.result.push(...response);
                this.cdr.markForCheck();
            });
        }
    }
}
