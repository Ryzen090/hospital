import { NgTemplateOutlet } from '@angular/common';
import {
    Component,
    DestroyRef,
    EventEmitter,
    inject,
    Input,
    Output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { lastValueFrom, Observable } from 'rxjs';
import { DialogService } from '../../services/dialog.service';
import { PatientVisit } from '../../types/patient-visit';
import { ButtonComponent } from '../button/button.component';
import { FormSelectFilterComponent } from '../form-select-filter/form-select-filter.component';
import { PatientDetailCardComponent } from '../patient-detail-card/patient-detail-card.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-select-patient',
    templateUrl: './select-patient.component.html',
    styleUrl: './select-patient.component.scss',
    imports: [
        FormSelectFilterComponent,
        ButtonComponent,
        PatientDetailCardComponent,
        ReactiveFormsModule,
        NgTemplateOutlet,
        TranslateModule
    ],
})
export class SelectPatientComponent {
    private _dialog = inject(DialogService);
    private readonly destroyRef = inject(DestroyRef);
    readonly viewValue = 'patient_profiles';

    public searchControl = new FormControl('');

    @Output() onSelect: EventEmitter<any> = new EventEmitter();
    @Output() onResetForm: EventEmitter<any> = new EventEmitter();

    data: PatientVisit | null = null;

    @Input({ required: true })
    routeList!: string;

    @Input() showInput: boolean = false;

    @Input() set data$(value$: Observable<PatientVisit>) {
        if (value$) {
            value$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
                next: (data) => {
                    this.data = data;
                    this.searchControl.setValue(
                        data?.patient_profiles?._id || ''
                    );
                    this.onSelect.emit(data);

                    if (this.searchControl.value) this.searchControl.disable();
                },
            });
        }
    }

    onSelectChange(data: unknown): void {
        this.data = data as PatientVisit;
        this.onSelect.emit(data);

        if (this.data) {
            this.searchControl.disable();
        }
    }

    async onOpenPatientDialog() {
        const dialog_payload = {
            route: this.routeList
        };

        const result = await lastValueFrom(
            this._dialog.openPatientListDialog(dialog_payload)
        );
        if (!result) return;

        this.data = result;
        this.searchControl.setValue(
            this.viewValue
                ? result[this.viewValue]?._id
                : result
                ? result?._id
                : ''
        );
        this.onSelect.emit(result);
        if (this.data) this.searchControl.disable();
    }

    onReset(): void {
        this.searchControl.setValue('');
        this.onSelect.emit(null);
        this.onResetForm.emit();
        this.data = null;
        this.searchControl.enable();
    }
}
