import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { TranslateService, LangChangeEvent, TranslateModule } from '@ngx-translate/core';
import { lastValueFrom, Subject, takeUntil, timer } from 'rxjs';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { CommonModule, LowerCasePipe, NgTemplateOutlet } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormatNumberPipe } from '../../pipes/format-number.pipe';
import { TranslateObjectPipe } from '../../pipes/translate-object.pipe';
import { LocalizePipePipe } from '../../pipes/localize-pipe.pipe';
import { LoadingService } from '../../services/loading.service';
import { Pagination } from '../../types/class/pagination';
import { LANG } from '../../types/core/lang.enum';
import { STATUS } from '../../types/enums/status.enum';
import { IconButtonComponent } from "../icon-button/icon-button.component";
import { TableSmoothScrollDirective } from '../../directives/table-smooth-scroll.directive';
import { ChipComponent } from "../chip/chip.component";
import { MatChipsModule } from '@angular/material/chips';
import { TimePipe } from "../../pipes/time-pipe.pipe";
import { GetPropValuePipe } from './pipes/get-prop-value.pipe';
import { IsArrayElementPipe } from './pipes/is-array-element.pipe';
import { TableSetup } from './types/table-setup';
import { EmptyListComponent } from '../empty-list/empty-list.component';
import { SessionStorageService } from '../../services/session-storage.service';
import { SessionStorage } from '../../types/enums/session-storage.enum';
import { MatMenuModule } from '@angular/material/menu';

@Component({
    selector: 'app-table-template',
    templateUrl: './table-template.component.html',
    styleUrl: './table-template.component.scss',
    imports: [
        MatTableModule,
        MatPaginatorModule,
        MatButtonModule,
        MatIconModule,
        TranslateModule,
        MatChipsModule,
        MatSlideToggleModule,
        MatTooltipModule,
        LocalizePipePipe,
        FormatNumberPipe,
        IconButtonComponent,
        TableSmoothScrollDirective,
        ChipComponent,
        NgTemplateOutlet,
        TimePipe,
        GetPropValuePipe,
        IsArrayElementPipe,
        EmptyListComponent,
        MatMenuModule,
        CommonModule,
    ],
    providers: [TranslateObjectPipe, LocalizePipePipe, FormatNumberPipe, LowerCasePipe]
})
export class TableTemplateComponent implements OnInit, OnDestroy {
    lang: LANG;
    readonly LANG = LANG;
    readonly STATUS = STATUS;

    records: any[] = [];
    recordDataSource = new MatTableDataSource(this.records);
    recordPagination: Pagination = { page: 1, limit: 10, total: 1 };
    pageSizeOptions = [5, 10, 20, 50, 100];
    displayedColumns: Array<string> = [];
    isEmpty: boolean = false;

    /**
     * @description List of page keys that allow for custom badge display
     */
    pageKeys: string[] = [];

    @Input() setup = new TableSetup();
    @Input() emptyListSize?:  'medium' | 'small';

    //   @Input() showShadow: boolean = true;
    //   @Input() showPagination: boolean = true;
    //   @Input() dialogTable: boolean = false;

    @Output() onEdit: EventEmitter<any> = new EventEmitter();
    @Output() onRemove: EventEmitter<any> = new EventEmitter();
    @Output() onAccept: EventEmitter<any> = new EventEmitter();
    @Output() onDeselect: EventEmitter<any> = new EventEmitter();
    @Output() onSelect: EventEmitter<any> = new EventEmitter();
    @Output() onView: EventEmitter<any> = new EventEmitter();
    @Output() onChoose: EventEmitter<any> = new EventEmitter();
    @Output() onToggleSlider: EventEmitter<any> = new EventEmitter();
    @Output() onPrint: EventEmitter<any> = new EventEmitter();
    @Output() onPageChange: EventEmitter<any> = new EventEmitter();
    @Output() onExportCustomExcel: EventEmitter<void> = new EventEmitter<void>();
    @Output() updateStatus = new EventEmitter<any>();

    @ViewChild(TableSmoothScrollDirective) tableSmoothScroll!: TableSmoothScrollDirective;
    private destroy = new Subject<void>();
    constructor(
        private translate: TranslateService,
        private sss: SessionStorageService,
        private transObj: TranslateObjectPipe,
        private localizePipe: LocalizePipePipe,
        private formatNumberPipe: FormatNumberPipe,
        private lowerCasePipe: LowerCasePipe,
        private loadingService: LoadingService,
    ) {
        this.lang = this.translate.currentLang as LANG;
        this.translate.onLangChange.pipe(takeUntil(this.destroy)).subscribe((event: LangChangeEvent) => {
            this.lang = event.lang as LANG;
        });
    }

    ngOnInit(): void {
        this.setup.updateNotifier.pipe(takeUntil(this.destroy)).subscribe((res: any) => {
            this.handleUpdate();
        });

        this.handleUpdate();
    }

    async handleUpdate() {
        this.records = this.setup?.response?.list || this.setup?.response || [];
        this.recordDataSource = new MatTableDataSource(this.records);
        this.isEmpty = this.records.length === 0;
        this.recordPagination = this.setup?.response?.pagination || { page: 1, limit: 10, total: 0 };

        const cols = this.setup.columns;
        const shouldShowOrder = this.setup.showOrder && cols.length > 0;
        const shouldShowAction = this.setup.showAction && cols.length > 0;
        const hiddenColumns = this.setup.hiddenColumns;


        // Helper function to construct displayed columns based on visibility and ordering
        const buildDisplayedColumns = () => {
            let columns = cols.map(col => col.colDef);
            if (shouldShowOrder) columns.unshift('no');
            if (shouldShowAction) columns.push('action');
            return columns;
        };


        // Set displayed columns, filtering hidden columns if specified
        this.displayedColumns = hiddenColumns.length > 0
            ? buildDisplayedColumns().filter(col => !hiddenColumns.includes(col))
            : buildDisplayedColumns();


        await lastValueFrom(timer(0));
        this.tableSmoothScroll?.update();
    }

    // saveCurrentFilter(filter: { page_key: string, [key: string]: any }) {
    //     if (!this.setup.pageKey) return;

    //     filter.page_key = this.setup.pageKey;
    //     this.sss.saveObject(SessionStorage.filter, filter);
    // }

    // fetchPreviousFilter() {
    //     const filter = this.sss.getObject(SessionStorage.filter);
    //     if (filter && filter.page_key == this.setup.pageKey) {
    //         this.setup.filter = filter;
    //     }
    // }

    onUpdateStatus(data: any): void {
        this.updateStatus.emit(data);
    }

    onClickEdit(data: any) {
        this.onEdit.emit(data);
    }

    onClickRemove(data: any) {
        this.onRemove.emit(data);
    }

    onDeselectElement(data: any) {
        this.onDeselect.emit(data);
    }
    onSelectElement(data: any) {
        this.onSelect.emit(data);
    }

    onClickAccept(data: any) {
        this.onAccept.emit(data);
    }

    onClickView(data: any) {
        this.onView.emit(data);
    }

    onToggleActive(data: any, event: MatSlideToggleChange) {
        this.onToggleSlider.emit({ data, event });
    }

    onClickPageChange(event: any) {
        this.onPageChange.emit(event);
    }

    onChooseElement(data: any) {
        this.onChoose.emit(data);
    }

    onPrintElement(data: any) {
        this.onPrint.emit(data);
    }

    onMenuEdit(data: any) {
        this.onEdit.emit(data);

    }
    onMenuDelete(data: any) {
        this.onRemove.emit(data);
    }

    onMenuView(data: any) {
        this.onView.emit(data);
    }

    isNotString(value: any): value is string {
        return typeof value != 'string';
    }

    onHandleExportCustomExcel() {
        this.onExportCustomExcel.emit();
    }

    // async onHandleExportExcel() {
    //   this.loadingService.setLoading(true);
    //   const response = this.setup.fetchExportData ? await lastValueFrom(this.setup.fetchExportData()) : { data: this.records };


    //   /**
    //    * ===========================================================================
    //    * FILTER COLUMNS FOR EXPORT
    //    * ===========================================================================
    //    */
    //   const exportableColumns = this.setup.columns.filter(
    //     (col) => col.excelConfig?.export !== false // Default is true
    //   );


    //   /**
    //    * ===========================================================================
    //    * TRANSFORM DATA FOR EXPORT
    //    * ===========================================================================
    //    */
    //   const records = response?.data?.length > 0 ? response.data : response?.data?.data?.length > 0 ? response.data.data : [];
    //   const export_data = records.map((record: any, index: number) => {
    //     const rowData = exportableColumns.map(column => {
    //       const value = this.getPropertyValue(record, column);

    //       // Return formatted values based on column properties
    //       if ((value === undefined || value === null || value == "") && !column.useEmpAmount) {
    //         return '-'; // Empty cell for undefined or null
    //       } else if ((value === undefined || value === null || value == "") && column.useEmpAmount) {
    //         return '0'; // Empty cell for undefined or null
    //       } else if (column.useDatePipe && !column.excelDatePipeFormat) {
    //         return this.localizePipe.transform(value, column.datePipeFormat || 'DD-MMM-yyyy');
    //       } else if (column.useNumberFormat) {
    //         return `${this.formatNumberPipe.transform(value)} ${column.numberFormatSuffix || ''}`;
    //       } else if (column.useGender) {
    //         return this.translate.instant('gender.' + value);
    //       } else if(column.excelDatePipeFormat) {
    //         const formatDate = (isoDate: string): string => {
    //           return moment(isoDate).format(column.excelDatePipeFormat || 'DD/MM/YYYY');
    //         };
    //         return `${formatDate(value)}`;

    //       } else if (column.useBadge) {
    //         if (this.isArrayElement(value)) {
    //           const translateArray = [];
    //           for (let item of value) {
    //             const translated = this.translate.instant((column?.badgePrefix || '') + item.toString().toLowerCase());
    //             translateArray.push(' ' + translated);
    //           }

    //           return translateArray.toString();

    //         } else {
    //           return this.translate.instant((column?.badgePrefix || '') + value.toString().toLowerCase());

    //         }
    //       }

    //       return value;
    //     });

    //     // Add index at the start of each row
    //     return [index + 1, ...rowData];
    //   });

    //   if(this.setup.additional_data) {
    //     const additional_data = records
    //     this.onPrepareAndDownloadExcel({
    //       columns: exportableColumns,
    //       exportData: export_data,
    //       title: this.setup.excelTitle || '',
    //       excelDate: this.setup.excelDate,
    //       additional_data: additional_data
    //     });
    //   } else if(this.setup.custom_header_excel) {
    //     this.onPrepareAndDownloadExcel({
    //       columns: exportableColumns,
    //       exportData: export_data,
    //       title: this.setup.excelTitle || '',
    //       excelDate: this.setup.excelDate,
    //       custom_header_excel: true
    //     });
    //   } else {
    //     this.onPrepareAndDownloadExcel({
    //       columns: exportableColumns,
    //       exportData: export_data,
    //       title: this.setup.excelTitle || '',
    //       excelDate: this.setup.excelDate
    //     });
    //   }


    // }

    // async onPrepareAndDownloadExcel(params: { columns: Array<TableColumn>, exportData: any, title: string, excelDate?: any, additional_data?: any, custom_header_excel?: boolean }) {
    //   const workbook = this.excelService.newWorkbook();
    //   const worksheet = workbook.addWorksheet();


    //   /**
    //    * ===========================================================================
    //    * GENERATE DEFAULT HEADER OF EXCEL FILE
    //    * ===========================================================================
    //    */
    //   if(params.additional_data) {
    //     await this.excelService.generateDefaultExcelHeader(workbook, worksheet, params.columns.length + 1);
    //   } else if(params.custom_header_excel) {
    //     await this.excelService.generateCustomExcelHeader(workbook, worksheet, params.columns.length, undefined, params.excelDate);
    //   } else {
    //     await this.excelService.generateDefaultExcelHeader(workbook, worksheet, params.columns.length);
    //   }


    //   /**
    //    * ===========================================================================
    //    * SET REPORT TITLE
    //    * ===========================================================================
    //    */
    //   const report_title = this.translate.instant(params.title || '');
    //   if(params.custom_header_excel) {
    //     this.excelService.setTitle(worksheet, `A10`, report_title, { font_family: 'Khmer OS Muol Light', bold: false });
    //   } else {
    //     this.excelService.setTitle(worksheet, `A9`, report_title, { bold: true });
    //   }
    //   if(params.excelDate && !params.custom_header_excel) {
    //     if(params.excelDate.start_date != params.excelDate.end_date){
    //       const report_date = `ចាប់ពីថ្ងៃទី ${params.excelDate.start_date} រហូតដល់ថ្ងៃទី ${params.excelDate.end_date}`;
    //       this.excelService.setTitle(worksheet, `A10`, report_date, { bold: true });
    //     } else {
    //       const report_date = `ថ្ងៃទី ${params.excelDate.start_date}`;
    //       this.excelService.setTitle(worksheet, `A10`, report_date, { bold: true });
    //     }
    //   }


    //   /**
    //    * ===========================================================================
    //    * SET TABLE HEADER
    //    * ===========================================================================
    //    */
    //   if(params.additional_data) {
    //     const headers = [
    //       this.translate.instant('no'),
    //       ...params.columns.map(column =>
    //         Array.isArray(column.title)
    //           ? column.title.map(title => this.translate.instant(title)).join(' ')
    //           : this.translate.instant(column.title)
    //       ),
    //       this.translate.instant('Ref No')
    //     ];

    //     const headerRow = worksheet.addRow(headers);
    //     this.excelService.generateTableHeader(headerRow, true, { x: 'center', y: 'middle' });
    //   } else {
    //     const headers = [
    //       this.translate.instant('no'),
    //       ...params.columns.map(column =>
    //         Array.isArray(column.title)
    //           ? column.title.map(title => this.translate.instant(title)).join(' ')
    //           : this.translate.instant(column.title)
    //       )
    //     ];

    //     const headerRow = worksheet.addRow(headers);
    //     this.excelService.generateTableHeader(headerRow, true, { x: 'center', y: 'middle' });
    //   }


    //   /**
    //    * ===========================================================================
    //    * GENERATE TABLE DATA
    //    * ===========================================================================
    //    */
    //   if(params.additional_data) {
    //     let additional_id = params.additional_data.map((item: any) => item._id);
    //     this.excelService.generateCustomTableData(params.exportData, worksheet, { x: 'center', y: 'middle' }, additional_id);
    //   } else {
    //     this.excelService.generateTableData(params.exportData, worksheet, { x: 'center', y: 'middle' });
    //   }
    //   // this.excelService.generateTableData(params.exportData, worksheet, { x: 'center', y: 'middle' });
    //   if(params.custom_header_excel) {
    //     this.excelService.autoSetColumnWidth(worksheet, {table_header_row: 11, minimalWidth: 10});
    //   } else {
    //     this.excelService.autoSetColumnWidth(worksheet);
    //   }
    //   this.excelService.setCollumnWidth(worksheet, 'A', 10);


    //   /**
    //    * ================================================
    //    * EXPORT EXCEL
    //    * ================================================
    //    */
    //   this.excelService.export(workbook, worksheet, report_title);
    //   this.loadingService.setLoading(false);
    // }

    ngOnDestroy(): void {
        this.destroy.next();
        this.destroy.complete();
    }
}




