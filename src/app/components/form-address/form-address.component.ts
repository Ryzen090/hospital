import { ChangeDetectorRef, Component, inject, Injector, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormControl, FormGroup, FormsModule, NG_VALIDATORS, NG_VALUE_ACCESSOR, NgControl, ReactiveFormsModule, ValidationErrors, Validator, Validators } from '@angular/forms';
import { FormSelectModule } from '../form-select/form-select.module';
import { FormInputComponent } from '../form-input/form-input.component';
import { BaseObject } from '../../types/base-object';
import { Subject, takeUntil, lastValueFrom } from 'rxjs';
import { FormAddressService } from './services/form-address.service';
import { TranslateObjectPipe } from '../../pipes/translate-object.pipe';
import { LANG } from '../../types/core/lang.enum';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-form-address',
    templateUrl: './form-address.component.html',
    styleUrl: './form-address.component.scss',
    providers: [
        {
            useExisting: FormAddressComponent,
            multi: true,
            provide: NG_VALUE_ACCESSOR
        },
        {
            useExisting: FormAddressComponent,
            multi: true,
            provide: NG_VALIDATORS
        }
    ],
    imports: [
        FormsModule,
        ReactiveFormsModule,
        FormSelectModule,
        FormInputComponent,
        TranslateObjectPipe
    ],
})
export class FormAddressComponent implements OnInit, OnDestroy, ControlValueAccessor, Validator, OnChanges {

    provinces = new Array<BaseObject>();
    districts = new Array<BaseObject>();
    communes = new Array<BaseObject>();
    villages = new Array<BaseObject>();

    form = new FormGroup({
        city_provinces: new FormControl<string | null>({ value: null, disabled: false }, Validators.required),
        districts: new FormControl<string | null>({ value: null, disabled: true }),
        communes: new FormControl<string | null>({ value: null, disabled: true }),
        villages: new FormControl<string | null>({ value: null, disabled: true }),
        house_number: new FormControl<string | null>({ value: null, disabled: false }),
        street: new FormControl<string | null>({ value: null, disabled: false }),
        // address: new FormControl<string | null>({ value: null, disabled: false }, Validators.required),
    });

    @Input() optionalCityProvince: boolean = false;

    lang!: LANG;
    readonly Lang = LANG;

    public isDisabled: boolean = false;
    private destroy: Subject<void> = new Subject();
    private addressService = inject(FormAddressService);
    private translateService = inject(TranslateService);
    private cdr = inject(ChangeDetectorRef);
    onTouched: () => void = () => {};

    ngOnChanges(changes: SimpleChanges): void {
        if(changes['optionalCityProvince'] && changes['optionalCityProvince'].currentValue) {
            this.form.get('city_provinces')?.clearValidators();
            this.form.get('city_provinces')?.updateValueAndValidity({ emitEvent: false });
        }
    }

    ngOnInit(): void {
        this.lang = this.translateService.currentLang as LANG;
        this.translateService.onLangChange.pipe(takeUntil(this.destroy)).subscribe(ev => {
            this.lang = ev.lang as LANG;
        });
        this.fetchProvinces();
    }

    writeValue(obj: any): void {
        if (!obj) {
            this.form.reset({}, { emitEvent: false });
            return;
        }

        this.form.patchValue(obj, { emitEvent: false });
        this.form.updateValueAndValidity({ emitEvent: false });


        if (obj.city_provinces) {
            this._fetchDistrict(obj.city_provinces._id);
            this.form.controls.city_provinces.setValue(obj.city_provinces._id, { emitEvent: false });

            if (obj.districts) {
                this._fetchCommune(obj.districts._id);
                this.form.controls.districts.setValue(obj.districts._id, { emitEvent: false });

                if (obj.communes) {
                    this._fetchVillage(obj.communes._id);
                    this.form.controls.communes.setValue(obj.communes._id, { emitEvent: false });

                    if (obj.villages) {
                        this.form.controls.villages.setValue(obj.villages._id, { emitEvent: false });
                    }
                }
            }
        }

    }

    registerOnChange(fn: any): void {
        this.form.valueChanges.pipe(takeUntil(this.destroy)).subscribe(fn);
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;

    }

    setDisabledState(disabled: boolean): void {
        this.isDisabled = disabled;

        if (this.isDisabled && this.form.enabled) {
            this.form.disable({ emitEvent: false });
        } else {
            for (const control of ['city_provinces', 'house_number', 'street']) {
                this.form.get(control)?.enable({ emitEvent: false });
                this.form.get(control)?.updateValueAndValidity({ emitEvent: false });
                this.cdr.markForCheck();
            }
        }
    }

    validate(_control: AbstractControl): ValidationErrors | null {
        if (this.form.valid) {
            return null;
        }
        const errors: any = {};
        for (const control in this.form.controls) {
            if (this.form.get(control)?.errors) {
                errors[control] = this.form.get(control)?.errors;
            }
            if (_control?.touched) {
                this.form.get(control)?.markAsTouched();
            }
        }

        return errors;
    }

    private async fetchProvinces() {
        const response = await lastValueFrom(this.addressService.getProvinces());
        if (!response.list) return;

        this.provinces = response.list;
    }

    async onProvinceChange(pro_id: number) {
        await this.resetControl(['districts', 'communes', 'villages']);
        this._fetchDistrict(pro_id);
    }

    private async _fetchDistrict(pro_id: number) {
        const response = await lastValueFrom(this.addressService.getDistricts({ city_provinces: pro_id }));
        if (!response.list) return;


        this.districts = response.list;
        if (this.isDisabled) return;

        this.form.controls.districts.enable({ emitEvent: true });
    }

    async onDistrictChange(district_id: number) {
        await this.resetControl(['communes', 'villages']);
        this._fetchCommune(district_id);
    }

    private async _fetchCommune(district_id: number) {
        const response = await lastValueFrom(this.addressService.getCommunes({ districts: district_id }));
        if (!response.list) return;

        this.communes = response.list;
        if (this.isDisabled) return;

        this.form.controls.communes.enable({ emitEvent: true });
    }

    async onCommuneChange(commune_id: number) {
        await this.resetControl(['villages']);
        this._fetchVillage(commune_id);
    }

    private async _fetchVillage(commune_id: number) {
        const response = await lastValueFrom(this.addressService.getvillages({ communes: commune_id }));
        if (!response.list) return;


        this.villages = response.list;
        if (this.isDisabled) return;

        this.form.controls.villages.enable({ emitEvent: true });
    }

    async resetControl(controls: string[]) {
        for (let control of controls) {
            this.form.get(control)?.disable({ emitEvent: false });
            this.form.get(control)?.setValue(null, { emitEvent: false });
            this.form.get(control)?.updateValueAndValidity({ emitEvent: false });
            this.cdr.markForCheck();
        }
    }

    ngOnDestroy(): void {
        this.destroy.next();
        this.destroy.complete();
    }
}
