import { Component, EventEmitter, forwardRef, inject, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';
import { FormInputComponent } from '../form-input/form-input.component';
import { FormSelectModule } from '../form-select/form-select.module';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { DialogService } from '../../services/dialog.service';
import { lastValueFrom } from 'rxjs';
import { PatientProfileService } from '../../services/hospital/patient-profile.service';

@Component({
    selector: 'app-search-nssf-member',
    templateUrl: './search-nssf-member.component.html',
    styleUrl: './search-nssf-member.component.scss',
    imports: [
        TranslateModule,
        MatIconModule,
        FormSelectModule,
        ReactiveFormsModule,
        FormInputComponent,
        ButtonComponent,
    ],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => SearchNssfMemberComponent),
            multi: true
        }
    ]
})
export class SearchNssfMemberComponent {
    value: string | null = null;
    selectedMember: any;
    isReset: boolean = false;

    searchControl = new FormControl('');

    onChange: (value: string | null) => void = () => {};
    onTouched: () => void = () => {};

    @Output() getData: EventEmitter<any> = new EventEmitter<any>();
    @Output() onReset: EventEmitter<any> = new EventEmitter<any>();

    private patienProfileService = inject(PatientProfileService);
    constructor(
        private dialog: DialogService,
    ) {}

    // Called when form control updates the value
    writeValue(value: string | null): void {
        this.value = value;
        if (!value) {
            this.searchControl.reset('', { emitEvent: false });
            this.selectedMember = null;
        }
        // this.searchControl.setValue(value);
    }

    // Registers a function to be called when value changes
    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    // Registers a function to be called when touched
    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    onResetSearch() {
        this.isReset = false;
        this.searchControl.reset('', { emitEvent: false });
        this.onReset.emit();
    }

    async onSelectNssfMember() {
        const nssf_id: any = this.searchControl.value;
        await lastValueFrom(this.patienProfileService.getNssfMember(nssf_id)).then((res) => {
            this.getData.emit(res.data);
            this.isReset = true;
        },
        (err) => {
            this.searchControl.reset('', { emitEvent: false });
            this.isReset = false;
        }
    );

    }
}
