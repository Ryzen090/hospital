import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    input,
} from '@angular/core';
import {
    ControlValueAccessor,
    FormControl,
    FormsModule,
    NgControl,
    ReactiveFormsModule,
} from '@angular/forms';
import { provideMomentDateAdapter } from '@angular/material-moment-adapter';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import {
    NgxMatDatepickerInput,
    NgxMatDatetimepicker,
} from '@ngxmc/datetime-picker';
import moment, { isMoment, Moment } from 'moment';

export const CUSTOM_DATETIME_FORMATS = {
    parse: {
        dateInput: 'DD/MM/YYYY HH:mm',
    },
    display: {
        dateInput: 'DD/MM/YYYY, hh:mm A',
        monthYearLabel: 'MMM YYYY',
        dateA11yLabel: 'LL',
        monthYearA11yLabel: 'MMMM YYYY',
    },
};

@Component({
    selector: 'app-datetime-picker',
    standalone: true,
    templateUrl: './form-datetime-picker.component.html',
    styleUrls: ['./form-datetime-picker.component.scss'],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        MatDatepickerModule,
        NgxMatDatetimepicker,
        NgxMatDatepickerInput,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [provideMomentDateAdapter(CUSTOM_DATETIME_FORMATS)],
})
export class FormDatetimePickerComponent
    implements ControlValueAccessor, ErrorStateMatcher
{
    readonly ngControl = inject(NgControl, { optional: true, self: true });

    label = input.required<string>();
    prefixIcon = input<string>('');
    suffixIcon = input<string>('');
    prefixSvgIcon = input<string>('');
    suffixSvgIcon = input<string>('date-picker');
    useDefaultTime = input<boolean>(false);

    min = input<Moment | null>(null);
    max = input<Moment | null>(null);

    datetimeControl = new FormControl<Moment | null>(moment());

    disabled: boolean = false;

    value: Moment | null = null;

    preDate: Date | null = null;

    baseDateTime: number | null = null;

    onTouched: () => void = () => {};
    onChange: (value: unknown) => void = () => {};

    constructor() {
        if (this.ngControl) {
            this.ngControl.valueAccessor = this;
        }
    }

    ngOnInit(): void {
        if (this.ngControl) {
            this.datetimeControl = this.ngControl.control as FormControl;

            // set the default value to the baseDateTime variable
            if (this.datetimeControl.value) {
                if (typeof this.datetimeControl.value === 'string') {
                    this.baseDateTime = new Date(
                        this.datetimeControl.value
                    ).setHours(0, 0, 0, 0);
                } else if (isMoment(this.datetimeControl.value)) {
                    this.baseDateTime = this.datetimeControl.value
                        .toDate()
                        .setHours(0, 0, 0, 0);
                }
            }
        }
    }

    writeValue(value: Moment | null): void {
        this.value = value;
    }

    registerOnChange(fn: (value: unknown) => void): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled = isDisabled;
    }

    isErrorState(): boolean {
        const control = this.datetimeControl;
        return !!(control && control.touched && control.invalid);
    }

    onDateChange(): void {
        if (!this.useDefaultTime()) {
            const now = new Date();

            // Set the default date to the start of the day (00:00:00) of the selected date
            let valueControl = this.datetimeControl.value
                ?.toDate()
                .setHours(0, 0, 0, 0);

            // Set the current date and time
            let currentDateTime = this.datetimeControl.value
                ?.toDate()
                .setHours(now.getHours(), now.getMinutes(), 0, 0);

            // Check if preDate is not set and the base date time is not equal to the valueControl
            if (!this.preDate && this.baseDateTime !== valueControl) {
                this.preDate = new Date(valueControl!);
                this.datetimeControl.setValue(moment(currentDateTime));
            }

            this.onChange(this.datetimeControl.value);
        }
    }
}
