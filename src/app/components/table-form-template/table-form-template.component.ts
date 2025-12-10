import { LowerCasePipe, NgClass } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { LangChangeEvent, TranslateModule, TranslateService } from '@ngx-translate/core';
import { lastValueFrom, Subject, takeUntil, timer } from 'rxjs';
import { TableSmoothScrollDirective } from '../../directives/table-smooth-scroll.directive';
import { BASE_OPTION_DATA, ON_PUSH } from '../../helper/global-variable';
import { FormatNumberPipe } from '../../pipes/format-number.pipe';
import { LocalizePipePipe } from '../../pipes/localize-pipe.pipe';
import { TranslateObjectPipe } from '../../pipes/translate-object.pipe';
import { LANG } from '../../types/core/lang.enum';
import { STATUS } from '../../types/enums/status.enum';
import { EmptyListComponent } from '../empty-list/empty-list.component';
import { FormAutoCompleteComponent } from '../form-auto-complete/form-auto-complete.component';
import { FormInputComponent } from '../form-input/form-input.component';
import { FormSelectFilterComponent } from '../form-select-filter/form-select-filter.component';
import { FormSelectModule } from '../form-select/form-select.module';
import { IconButtonComponent } from '../icon-button/icon-button.component';
import { IsNotStringPipe } from './pipes/is-not-string.pipe';
import { TableFormColumn } from './types/table-form-column';
import { TableFormSetup } from './types/table-form-setup';

@Component({
    selector: 'app-table-form-template',
    templateUrl: './table-form-template.component.html',
    styleUrl: './table-form-template.component.scss',
    providers: [
        TranslateObjectPipe,
        LocalizePipePipe,
        FormatNumberPipe,
        LowerCasePipe,
    ],
    imports: [
        MatTableModule,
        MatPaginatorModule,
        MatButtonModule,
        MatIconModule,
        TranslateModule,
        MatChipsModule,
        MatSlideToggleModule,
        MatTooltipModule,
        TableSmoothScrollDirective,
        FormInputComponent,
        FormSelectModule,
        ReactiveFormsModule,
        TranslateObjectPipe,
        IconButtonComponent,
        EmptyListComponent,
        NgClass,
        FormAutoCompleteComponent,
        FormSelectFilterComponent,
        IsNotStringPipe
    ],
    changeDetection: ON_PUSH,
})
export class TableFormTemplateComponent implements OnInit, OnDestroy {
    lang: LANG;
    readonly LANG = LANG;
    readonly STATUS = STATUS;
    readonly baseOptionData = BASE_OPTION_DATA;

    recordDataSource = new MatTableDataSource();
    displayedColumns: Array<string> = [];
    isEmpty: boolean = false;

    @Input() setup = new TableFormSetup();
    @ViewChild(TableSmoothScrollDirective) tableSmoothScroll!: TableSmoothScrollDirective;
    @ViewChild('autoComplete') autoComplete!: FormAutoCompleteComponent;

    private destroy = new Subject<void>();
    constructor(
        private translate: TranslateService,
        private cdr: ChangeDetectorRef
    ) {
        this.lang = this.translate.currentLang as LANG;
        this.translate.onLangChange.pipe(takeUntil(this.destroy)).subscribe((event: LangChangeEvent) => {
            this.lang = event.lang as LANG;
        });
    }

    ngOnInit(): void {
        this.setup.updateNotifier
            .pipe(takeUntil(this.destroy))
            .subscribe((res: any) => {
                this.handleUpdate(res);
            });
    }

    async handleUpdate(res?: any) {
        this.setup.columns.map((col: TableFormColumn) => {
            if (col.type === 'select-filter' && typeof col.fetchSelectionData === 'function') {
                col.fetchSelectionData().subscribe((data) => {
                    col.selectionSource = data.list.filter((item: any) => !res?.includes(item._id));
                });
            }
        });

        this.recordDataSource.data = this.rows.controls || [];
        this.isEmpty = this.recordDataSource.data.length === 0;

        const cols = this.setup.columns;
        const shouldShowOrder = this.setup.showOrder && cols.length > 0;
        const shouldShowAction = this.setup.showAction && cols.length > 0;
        const hiddenColumns = this.setup.hiddenColumns;

        // Helper function to construct displayed columns based on visibility and ordering
        const buildDisplayedColumns = () => {
            let columns = cols.map((col) => col.colDef);

            if (shouldShowOrder) columns.unshift('no');
            if (shouldShowAction) columns.push('action');
            return columns;
        };

        // Set displayed columns, filtering hidden columns if specified
        this.displayedColumns =
            hiddenColumns.length > 0
                ? buildDisplayedColumns().filter(
                    (col) => !hiddenColumns.includes(col)
                )
                : buildDisplayedColumns();

        await lastValueFrom(timer(0));
        this.tableSmoothScroll?.update();
    }

    get rows(): FormArray {
        return this.setup['formGroup'].controls['rows'] as FormArray;
    }

    handleControlChange(element: FormGroup, col: TableFormColumn) {
        const payload = {
            control: element.controls[col.colDef] as FormControl,
            formGroup: element,
        };

        if (col.onChange) col.onChange(payload);
        if (this.setup.onChange) this.setup.onChange(payload);
        this.cdr.markForCheck();
    }

    selectFilterHandleControlChange(element: FormGroup, data: any, col: TableFormColumn) {
        let payload: any = {
            control: element.controls[col.colDef] as FormControl,
            formGroup: element,
            data: data
        };
        if (col.onChange) col.onChange(payload);
        if (this.setup.onChange) this.setup.onChange(payload);
        this.cdr.markForCheck();
    }

    className(width: number): string {
        return 'width-' + width;
    }

    onDeleteRow(index: number): void {
        this.rows.removeAt(index);
        this.rows.markAsDirty();
        this.handleUpdate();
    }

    onEditRow(index: number, data: any): void {
        const element = this.rows.at(index);
        element.patchValue(data);
    }

    ngOnDestroy(): void {
        this.destroy.next();
        this.destroy.complete();
    }
}
