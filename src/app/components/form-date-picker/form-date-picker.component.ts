import {
    AfterViewInit,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    computed,
    DoCheck,
    EventEmitter,
    forwardRef,
    inject,
    Inject,
    Injector,
    input,
    Input,
    OnDestroy,
    OnInit,
    Output,
    signal,
    ViewEncapsulation,
} from '@angular/core';
import {
    NG_VALUE_ACCESSOR,
    NG_VALIDATORS,
    ReactiveFormsModule,
    ControlValueAccessor,
    Validator,
    UntypedFormControl,
    UntypedFormBuilder,
    AbstractControl,
    ValidationErrors,
    NgControl,
    Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
    MAT_DATE_LOCALE,
    MAT_DATE_FORMATS,
    DateAdapter,
    ErrorStateMatcher,
    ShowOnDirtyErrorStateMatcher,
} from '@angular/material/core';
import {
    MatDatepickerModule,
    MatCalendarView,
    MatDatepickerInputEvent,
    MatDatepicker,
} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Moment } from 'moment';
import { Subject, takeUntil } from 'rxjs';
import { LANG } from '../../types/core/lang.enum';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MAT_MOMENT_DATE_ADAPTER_OPTIONS, MatMomentDateModule, MomentDateAdapter } from '@angular/material-moment-adapter';

@Component({
    selector: 'app-date-picker',
    templateUrl: './form-date-picker.component.html',
    styleUrl: './form-date-picker.component.scss',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'datepicker-control',
    },
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FormDatePickerComponent),
            multi: true,
        },
        {
            provide: MAT_DATE_LOCALE,
            useValue: 'en-US',
        },
        {
            provide: MAT_DATE_FORMATS,
            useValue: {
                parse: {
                    dateInput: 'DD-MM-YYYY',
                },
                display: {
                    dateInput: 'DD-MMM-YYYY',
                    monthYearLabel: 'YYYY',
                    dateA11yLabel: 'LL',
                    monthYearA11yLabel: 'YYYY',
                },
            },
        },
        {
            provide: DateAdapter,
            // useClass: CustomDateAdapter,
            useClass: MomentDateAdapter,
            deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS],
        },
        {
            provide: NG_VALIDATORS,
            multi: true,
            useExisting: FormDatePickerComponent,
        },
    ],
    imports: [
        CommonModule,
        MatIconModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatButtonModule,
        MatDatepickerModule,
        TranslateModule,
        MatInputModule,
    ],
})
export class FormDatePickerComponent
    implements OnDestroy, ControlValueAccessor, Validator, ErrorStateMatcher, OnInit, AfterViewInit
{
    label = input.required<string>();
    prefixIcon = input<string>('');
    suffixIcon = input<string>('');
    prefixSvgIcon = input<string>('');
    sufixSvgIcon = input<string>('date-picker');

    @Input() max?: Date | string | Moment | null = null;
    @Input() min?: Date | string | Moment | null = null;
    @Input() startView: MatCalendarView = 'multi-year';
    @Input() filter: any;
    @Input() closeOnMonthSelected: boolean = false;
    @Input() closeOnYearSelected: boolean = false;
    @Output() yearSelected: EventEmitter<Moment> = new EventEmitter();
    @Output() monthSelected: EventEmitter<Moment> = new EventEmitter();
    @Output() dateChange: EventEmitter<MatDatepickerInputEvent<Moment>> =
        new EventEmitter();
    @Output() opened: EventEmitter<void> = new EventEmitter();
    @Output() closed: EventEmitter<void> = new EventEmitter();

    onTouched: Function = () => {};
    touched: boolean = false;
    disabled: boolean = false;
    control: UntypedFormControl;

    private injector = inject(Injector);
    ngControl: NgControl | null = null;
    private _required = signal<boolean | null>(null);
    required = computed(() => this._required() ?? this.ngControl?.control?.hasValidator(Validators.required) ?? false);
    private _cdr = inject(ChangeDetectorRef);

    get matcher(): ErrorStateMatcher {
        return this;
    }

    isErrorState(): boolean {
        const ctrl = this.ngControl?.control;
        return !!ctrl && ctrl.touched && ctrl.invalid;
    }

    private destroyed: Subject<void> = new Subject();

    constructor(
        private _adapter: DateAdapter<Moment>,
        private fb: UntypedFormBuilder,
        private translateService: TranslateService,
        private cd: ChangeDetectorRef,
        @Inject(MAT_DATE_LOCALE) private _locale: string
    ) {
        this.control = this.fb.control(null);
        this._locale = this.translateService.currentLang == LANG.KM ? 'km-KH' : 'en-US';
        this._adapter.setLocale(this._locale);

        this.translateService.onLangChange
            .pipe(takeUntil(this.destroyed))
            .subscribe((event) => {
                this._locale = event.lang == LANG.KM ? 'km-KH' : 'en-US';
                this._adapter.setLocale(this._locale);
            });
    }

    ngOnInit(): void {
        this.ngControl = this.injector.get(NgControl, null, { self: true });
    }

    ngAfterViewInit(): void {
        this.control = this.ngControl?.control as UntypedFormControl;
    }

    writeValue(obj: any): void {
        if (this.control.value !== obj) {
            this.control.setValue(obj, { emitEvent: false });
        }
        this.cd.markForCheck();
    }

    registerOnChange(fn: any): void {
        this.control.valueChanges.pipe(takeUntil(this.destroyed)).subscribe(fn);
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    setDisabledState(disabled: boolean) {
         this.disabled = disabled;
        if (disabled && this.control.enabled) {
            this.control.disable();
        } else if (!disabled && this.control.disabled) {
            this.control.enable();
        }
    this.cd.markForCheck();
    }

    openDatePicker(datepicker: MatDatepicker<Date>): void {
        datepicker.open();
        this.opened.emit();
    }

    onCloseDate(): void {
        this.closed.emit();
        this.onTouched();
    }

    onMonthSelected(e: Moment, picker: MatDatepicker<Moment>): void {
        if (this.closeOnMonthSelected) {
            this.control.setValue(e);
            picker.close();
        }
        this.monthSelected.emit(e);
    }

    onYearSelected(e: Moment, picker: MatDatepicker<Moment>): void {
        if (this.closeOnYearSelected) {
            this.control.setValue(e);
            picker.close();
        }
        this.yearSelected.emit(e);
    }

    validate(_control: AbstractControl): ValidationErrors | null {
        if (_control?.touched) {
            this.isErrorState();
            this._cdr.markForCheck();
        }

        if (this.control.valid) {
            return null;
        }

        return this.control.errors;
    }

    onDateChange(event: any) {
        this.dateChange.emit(event);
    }

    onBlur(): void {
        this.ngControl?.control?.touched;
    }

    get ctr(): AbstractControl | null {
        return this.ngControl?.control ?? null;
    }

    ngOnDestroy(): void {
        this.destroyed.next();
        this.destroyed.complete();
    }
}
