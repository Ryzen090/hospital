import {
    ChangeDetectorRef,
    Component,
    computed,
    inject,
    input,
    signal,
    ViewChild,
} from '@angular/core';
import {
    AbstractControl,
    ControlValueAccessor,
    FormControl,
    FormGroupDirective,
    NgControl,
    NgForm,
    ReactiveFormsModule,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormField } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput, MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { COLLAPSE } from '../../../../helper/animation';
import { ON_PUSH } from '../../../../helper/global-variable';
import { PasswordErrorTypeEnum } from '../../../../types/enums/enum-constant.enum';
import { ISampleObject } from '../../../../types/object';
import { PasswordErrorType } from '../../../../types/password';

@Component({
    selector: 'app-form-input-password',
    imports: [
        MatFormField,
        MatInputModule,
        MatIconModule,
        TranslateModule,
        MatButtonModule,
        ReactiveFormsModule,
        // PasswordErrorTypePipe
    ],
    templateUrl: './form-input-password.component.html',
    styleUrl: './form-input-password.component.scss',
    animations: [COLLAPSE],
    changeDetection: ON_PUSH,
})
export class FormInputPasswordComponent
    implements ControlValueAccessor, ErrorStateMatcher
{
    readonly ngControl = inject(NgControl, { optional: true, self: true });
    private readonly cdr = inject(ChangeDetectorRef);

    control!: FormControl;

    label = input<string | null>(null);
    customErrorMessage = input<string | null>(null);
    customErrorName = input<string | null>(null);
    showSuggestions = input<boolean>(false);

    @ViewChild(MatInput) matInput!: MatInput;

    private _visible = signal<boolean>(false);
    disabled = signal<boolean>(false);
    value = signal<string | null>(null);

    type = computed(() => (this._visible() ? 'text' : 'password'));
    icon = computed(() =>
        this._visible() ? 'visibility-hidden' : 'visibility'
    );

    timeout!: ReturnType<typeof setTimeout>;

    readonly passwordType = PasswordErrorTypeEnum;

    passwordErrorTypeList: Array<ISampleObject & { _id: PasswordErrorType }> = [
        {
            _id: this.passwordType.TEXT_CASE,
            name: 'validation.text_case',
        },
        {
            _id: this.passwordType.NUMBER,
            name: 'validation.number',
        },
        {
            _id: this.passwordType.MINLENGTH,
            name: 'validation.minlength',
        },
        {
            _id: this.passwordType.SPACE,
            name: 'validation.space',
        },
        {
            _id: this.passwordType.SPACIAL_CHAR,
            name: 'validation.spacial_char',
        },
    ];

    onChange: (value: any) => void = () => {};
    onTouched: () => void = () => {};

    constructor() {
        // register the component as a custom form control
        if (this.ngControl) {
            this.ngControl.valueAccessor = this;
            this.control = this.ngControl.control as FormControl;
        }
    }

    ngOnInit() {
        if (this.ngControl)
            this.control = this.ngControl.control as FormControl;
    }

    get matcher(): ErrorStateMatcher {
        return this;
    }

    isErrorState(
        control: AbstractControl | null,
        form: FormGroupDirective | NgForm | null
    ): boolean {
        return (
            (this.ngControl?.control?.touched ?? false) &&
            (this.ngControl?.control?.invalid ?? false)
        );
    }

    onInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.value.set(input.value);
        this.onChange(input.value);

        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => {
            this.matInput.updateErrorState();
        }, 250);
    }

    onVisibilityClick(event: MouseEvent): void {
        this._visible.set(!this._visible());
        event.stopPropagation();
    }

    writeValue(value: any): void {
        this.value.set(value);
        this.cdr.markForCheck();
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled.set(isDisabled);
    }
}
