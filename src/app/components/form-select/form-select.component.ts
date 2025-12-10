import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    computed,
    ContentChildren,
    ElementRef,
    EventEmitter,
    forwardRef,
    inject,
    Injector,
    input,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    Output,
    QueryList,
    signal,
    SimpleChanges,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import {
    AbstractControl,
    ControlValueAccessor,
    NG_VALIDATORS,
    NG_VALUE_ACCESSOR,
    NgControl,
    UntypedFormBuilder,
    UntypedFormControl,
    ValidationErrors,
    Validators,
} from '@angular/forms';
import { MatOption, MatSelectChange } from '@angular/material/select';
import { ScrollStatus } from 'smooth-scrollbar/interfaces';
import { Subject, takeUntil } from 'rxjs';
import {
    ErrorStateMatcher,
    MAT_OPTION_PARENT_COMPONENT,
} from '@angular/material/core';
import { ContainerSmoothScrollDirective } from '../../directives/container-smooth-scroll.directive';

@Component({
    selector: 'app-select',
    standalone: false,
    providers: [
        {
            provide: MAT_OPTION_PARENT_COMPONENT,
            useExisting: FormSelectComponent,
        },
        {
            provide: NG_VALUE_ACCESSOR,
            multi: true,
            useExisting: FormSelectComponent,
        },
    ],
    templateUrl: './form-select.component.html',
    styleUrl: './form-select.component.scss',
    encapsulation: ViewEncapsulation.None,
})
export class FormSelectComponent
    implements
        AfterViewInit,
        OnInit,
        OnDestroy,
        OnChanges,
        ControlValueAccessor,
        ErrorStateMatcher
{
    label = input<string>('');
    enableSearch = input<boolean>(false);
    searchPlaceholder = input<string>();
    disabled: boolean = false;

    prefixIcon = input<string>('');
    suffixIcon = input<string>('');
    prefixSvgIcon = input<string>('');
    sufixSvgIcon = input<string>('select-picker');
    @Output() selectionChange = new EventEmitter<number>();

    @Output() listScroll: EventEmitter<ScrollStatus> = new EventEmitter();
    @Output() textSearchChange: EventEmitter<string> = new EventEmitter();
    @Output() searchSubmit: EventEmitter<string> = new EventEmitter();
    @Output() selectChange = new EventEmitter<any>();

    @ViewChild('listElement') listElement!: ElementRef<HTMLElement>;
    @ViewChild('listContainer') listContain!: ContainerSmoothScrollDirective;
    @ContentChildren(MatOption) queryOptions!: QueryList<MatOption>;

    isSubmittedSearchLastValue: boolean = false;
    options: any[] = [];
    select_value: any;

    // static nextId = 0;
    // id: number;

    form: UntypedFormControl;
    search: UntypedFormControl;

    destroy: Subject<void> = new Subject();

    valueText: string | null = null;
    onTouched: Function = () => {};
    touched: boolean = false;
    _opened: boolean = false;

    private injector = inject(Injector);
    ngControl: NgControl | null = null;
    private _required = signal<boolean | null>(null);
    required = computed(
        () =>
            this._required() ??
            this.ngControl?.control?.hasValidator(Validators.required) ??
            false
    );

    get matcher(): ErrorStateMatcher {
        return this;
    }
    onSelectionChange(event: MatSelectChange) {
        console.log('Selection changed:', event);

        this.selectionChange.emit(event.value); // pass only the value
    }
    isErrorState(): boolean {
        const ctrl = this.ngControl?.control;
        return !!ctrl && ctrl.touched && ctrl.invalid;
    }

    constructor(
        private cdr: ChangeDetectorRef,
        private fb: UntypedFormBuilder
    ) {
        // this.id = ++FormSelectComponent.nextId;
        this.form = this.fb.control(null);
        this.search = this.fb.control(null);
    }

    ngOnInit(): void {
        this.search.valueChanges
            .pipe(takeUntil(this.destroy))
            .subscribe((value) => {
                this.isSubmittedSearchLastValue = false;
                this.textSearchChange.emit(value);
                if (!value) {
                    this.searchSubmit.emit();
                    this.isSubmittedSearchLastValue = true;
                }
            });

        this.ngControl = this.injector.get(NgControl, null, { self: true });
        if (this.ngControl) {
            this.ngControl.valueAccessor = this;
        }
    }

    ngAfterViewInit() {
        this.queryOptions.changes
            .pipe(takeUntil(this.destroy))
            .subscribe(() => {
                this.initOptions();
            });

        this.initOptions();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (
            changes['value'] &&
            (changes['value'].currentValue ||
                changes['value'].currentValue == 0)
        ) {
            this.form.setValue(changes['value'].currentValue);
        }

        if (changes['label'] || changes['disabled'] || changes['readonly']) {
            this.cdr.detectChanges();
        }
    }

    initOptions() {
        this.options = this.queryOptions.map((x) => {
            return { value: x.value, viewValue: x.viewValue };
        });

        this.cdr.detectChanges();
    }

    writeValue(obj: any): void {
        if (obj === null) {
            this.search.reset('');
        }
        this.form.setValue(obj);
        this.cdr.detectChanges();
    }

    registerOnChange(fn: any): void {
        this.form.valueChanges.pipe(takeUntil(this.destroy)).subscribe(fn);
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    setDisabledState(disabled: boolean): void {
        this.disabled = disabled;

        if (this.disabled) {
            this.form.disable();
        } else {
            this.form.enable();
        }

        this.cdr.detectChanges();
    }

    onSearchSubmit(e: Event): void {
        e.stopPropagation();
        if (this.isSubmittedSearchLastValue) {
            return;
        }
        this.isSubmittedSearchLastValue = true;
        this.searchSubmit.emit(this.search.value);
    }

    onListScroll(e: any): void {
        this.listScroll.emit(e);
    }

    onSelectChange(event: any): void {
        this.select_value = event.value;
        this.selectChange.emit(this.select_value);
        this.cdr.detectChanges();
    }

    onBlur(): void {
        this.ngControl?.control?.markAsTouched();
    }

    get validator(): boolean {
        return (
            this.ngControl?.control?.hasValidator(Validators.required) ?? false
        );
    }

    get control(): AbstractControl | null {
        return this.ngControl?.control ?? null;
    }

    ngOnDestroy(): void {
        this.destroy.next();
        this.destroy.complete();
    }
}
