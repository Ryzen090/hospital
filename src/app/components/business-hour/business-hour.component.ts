import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatTable, MatTableModule } from '@angular/material/table';
import { FormSelectModule } from '../form-select/form-select.module';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { BusinessDays } from '../../types/business-days';
import { TimeOption } from '../../types/time';
import { days } from '../../types/day-labels';
import { MatTabNavPanel } from '@angular/material/tabs';
import { MatCardContent, MatCardModule } from '@angular/material/card';
import { EmptyListComponent } from '../empty-list/empty-list.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-business-hour',
    imports: [
        MatTableModule,
        FormsModule,
        FormSelectModule,
        MatSlideToggle,
        // MatTabNavPanel,
        MatCardModule,
        EmptyListComponent,
        TranslateModule,
    ],
    templateUrl: './business-hour.component.html',
    styleUrl: './business-hour.component.scss',
    standalone: true,
})
export class BusinessHourComponent implements OnInit {
    // businessHour: BusinessDays[] = [];
    displayedColumns: string[] = ['Day', 'Start Time', 'End Time'];
    startTimes: TimeOption[] = [];
    endTimes: TimeOption[] = [];
    constructor(public translate: TranslateService) {}

    private _businessHour: BusinessDays[] = days.map((day) => ({
        name: day.kh,
        name_en: day.en,
        status: -1,
        start_time: 0,
        end_time: 0,
    }));
    @Input() Filtered: boolean = false;
    @Input() display: boolean = false;
    @Input() set businessHour(value: BusinessDays[]) {
        // Use parent value only if it’s not-empty, otherwise keep default
        this._businessHour = value && value.length > 0 ? value : this._businessHour;
    }

    get businessHour(): BusinessDays[] {
        return this._businessHour;
    }
    
    // @Input() startTimes: { value: number; viewValue: string }[] = [];
    // @Input() endTimes: { value: number; viewValue: string }[] = [];

    @Output() businessHourChange = new EventEmitter<BusinessDays[]>();

    ngOnInit() {
        if (!this.display) {
            const times = this.generateTimes();
            this.startTimes = times;
            this.endTimes = times;
            // this.emitUpdated();
        }
    }

    private generateTimes(): TimeOption[] {
        const times: TimeOption[] = [];
        const totalMinutesInDay = 24 * 60;

        for (let minutes = 0; minutes < totalMinutesInDay; minutes += 5) {
            const hours24 = Math.floor(minutes / 60);
            const minutesPart = minutes % 60;

            const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
            const periodOfDay = hours24 < 12 ? 'AM' : 'PM';

            const paddedHours = hours12.toString().padStart(2, '0'); // add 0 padding for hours
            const Minutes = minutesPart.toString().padStart(2, '0');
            const label = `${paddedHours}:${Minutes} ${periodOfDay}`;

            times.push({ value: minutes, viewValue: label });
        }

        times.push({ value: 1439, viewValue: '11:59 PM' });
        return times;
    }
    private emitUpdated() {
        this.businessHourChange.emit([...this._businessHour]);
    }

    //display business hour base on status
    get filteredBusinessHour() {
        if (!this.display || !this.Filtered) {
            return this.businessHour;
        }
        return this.businessHour.filter((item) => item.status === 1);
    }

    // showActiveRows = (index: number, row: any) => {
    //     return !this.display || (this.display && row.status === 1);
    // };

    onToggleStatus(index: number, isChecked: boolean): void {
        this.businessHour = this.businessHour.map((item, i) =>
            i === index ? { ...item, status: isChecked ? 1 : -1 } : item
        );
        this.businessHourChange.emit([...this.businessHour]);
    }
    onStartTimeChange(index: number, value: number): void {
        this.businessHour = this.businessHour.map((item, i) =>
            i === index ? { ...item, start_time: value } : item
        );
        this.businessHourChange.emit([...this.businessHour]);
    }
    onEndTimeChange(index: number, value: number): void {
        this.businessHour = this.businessHour.map((item, i) =>
            i === index ? { ...item, end_time: value } : item
        );
        this.businessHourChange.emit([...this.businessHour]);
    }
    formatTime(minutes: number): string {
        const hrs = Math.floor(minutes / 60);
        const mins = minutes % 60;
        const periodOfDay = hrs < 12 ? 'AM' : 'PM';
        const displayHrs = hrs % 12 === 0 ? 12 : hrs % 12;
        const paddedMins = mins.toString().padStart(2, '0');
        const paddedHrs = displayHrs.toString().padStart(2, '0'); // add 0 padding for hours
        return `${paddedHrs}:${paddedMins} ${periodOfDay}`;
    }
}
