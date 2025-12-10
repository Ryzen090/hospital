import { CommonModule } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    computed,
    DoCheck,
    EventEmitter,
    inject,
    input,
    Output,
    signal,
    ViewChild,
} from '@angular/core';
import {
    AbstractControl,
    ControlValueAccessor,
    FormGroupDirective,
    NgControl,
    NgForm,
    ValidationErrors,
    Validator,
    Validators,
} from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput, MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { NonNegativeDirective } from '../../directives/none-negative.directive';
import { COLLAPSE } from '../../helper/animation';
import { IconButtonComponent } from '../icon-button/icon-button.component';

@Component({
    selector: 'app-input',
    templateUrl: './form-input.component.html',
    styleUrl: './form-input.component.scss',
    providers: [
        // {
        //     provide: NG_VALUE_ACCESSOR,
        //     useExisting: forwardRef(() => FormInputComponent),
        //     multi: true,
        // },
    ],
    imports: [
        MatInputModule,
        MatIconModule,
        MatFormFieldModule,
        TranslateModule,
        IconButtonComponent,
        CommonModule,
        NonNegativeDirective,
    ],
    animations: [COLLAPSE],
})
export class FormInputComponent
    implements ControlValueAccessor, Validator, ErrorStateMatcher, DoCheck
{
    type = input<string>('text');
    prefixIcon = input<string>();
    suffixIcon = input<string>();
    prefixSvgIcon = input<string>('');
    sufixSvgIcon = input<string>('');
    placeholder = input<string>('');
    validation = input<'khmer' | 'english' | 'number' | null>(null);
    separator = input<' ' | ','>(',');
    label = input<string>('');
    isTextArea = input<boolean>(false);
    isButtonIcon = input<boolean>(false);
    rows = input<number>();
    errorName = input<string>('');
    errorDescription = input<any>();
    mask = input<any>();

    isFocus: boolean | null = null;
    isPositiveOnly = input<boolean>(false);
    private _required = signal<boolean | null>(null);
    private _cdr = inject(ChangeDetectorRef);
    readonly ngControl = inject(NgControl, { optional: true, self: true });
    touched = signal(false);

    @Output() onClickIcon: EventEmitter<any> = new EventEmitter();
    @ViewChild(MatInput) matInput!: MatInput;

    value = signal<string | null>(null);
    timeout!: ReturnType<typeof setTimeout>;
    disabled: boolean = false;

    required = computed(
        () =>
            this._required() ??
            this.ngControl?.control?.hasValidator(Validators.required) ??
            false
    );

    onChange: (value: any) => void = () => {};
    onTouched: () => void = () => {};

    ngDoCheck(): void {
        const control = this.ngControl?.control;
        if (control?.touched) {
            this.touched.set(true);
            this.matInput?.updateErrorState();
            this._cdr.markForCheck();
        }
    }

    constructor() {
        if (this.ngControl) {
            this.ngControl.valueAccessor = this;
        }
    }

    isErrorState(
        control: AbstractControl | null,
        form: FormGroupDirective | NgForm | null
    ): boolean {
        const ctrl = this.ngControl?.control;
        return !!ctrl && ctrl.touched && ctrl.invalid;
    }

    onFocus(): void {
        this.touched.set(true);
        this.onTouched();
        this.isFocus = true;
        this.matInput.updateErrorState();
    }

    writeValue(value: string): void {
        // this.value = value;
        this.value.set(value);
        this._cdr.markForCheck();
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

    get matcher(): ErrorStateMatcher {
        return this;
    }

    onBlur(): void {
        this.isFocus = false;
        this.ngControl?.control?.markAsTouched();
        this.touched.set(true);
        this.matInput?.updateErrorState();
        this._cdr.markForCheck();
    }

    onInput(event: Event): void {
        const target = event.target as HTMLInputElement;
        let inputValue = target.value;

        if (this.validation()) {
            switch (this.validation()) {
                case 'khmer':
                    inputValue = inputValue.replace(/[^\u1780-\u17FF\s]/g, '');
                    break;
                case 'english':
                    inputValue = inputValue.replace(/[^a-zA-Z\s]/g, '');
                    break;
                case 'number':
                    inputValue = this.formatNumber(
                        inputValue.replace(/[^0-9]/g, '')
                    );
                    break;
                default:
                    break;
            }

            // Explicitly prevent invalid characters from being typed
            if (inputValue !== target.value) {
                const start = target.selectionStart ?? 0;
                const end = target.selectionEnd ?? 0;
                target.value = inputValue;
                target.setSelectionRange(start - 1, end - 1);
            }
        }
        this.value.set(inputValue);
        this.onChange(this.value());

        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => {
            this.matInput.updateErrorState();
        }, 230);
    }

    private formatNumber(value: string): string {
        return value.replace(/(\d)(?=(\d{3})+(?!\d))/g, `$1${this.separator}`);
    }

    validate(control: AbstractControl): ValidationErrors | null {
        const value = control.value;

        if (this.validation()) {
            switch (this.validation()) {
                case 'khmer':
                    if (value && /[^\u1780-\u17FF\s]/.test(value)) {
                        return { invalidKhmer: true };
                    }
                    break;
                case 'english':
                    if (value && /[^a-zA-Z\s]/.test(value)) {
                        return { invalidEnglish: true };
                    }
                    break;
                case 'number':
                    if (value && /[^0-9,\s]/.test(value)) {
                        return { invalidNumber: true };
                    }
                    break;
                default:
                    break;
            }
        }

        return null;
    }

    onClickIconButton() {
        this.onClickIcon.emit();
    }
}
