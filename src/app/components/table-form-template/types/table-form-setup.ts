import { EventEmitter } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { TableActionsHandlers } from '../../table-template/types/table-action-handler';
import { TableFormColumn, TableFormColumnChange } from './table-form-column';

export class TableFormSetup {
    columns: Array<TableFormColumn> = [];
    hiddenColumns: Array<string> = [];
    showOrder = true;
    showAction = true;
    showSticky = true;
    pageKey?: string;
    onChange?: (element: TableFormColumnChange) => any;

    /**
     * @description Customize table appearance
     * -------------------------------------------------
     */
    showShadow: boolean = true;
    dialogTable: boolean = false;

    actionHandlers: TableActionsHandlers = {
        show_view_btn_if: () => true,
        show_edit_btn_if: () => false,
        show_delete_btn_if: () => false,
    };

    private formGroup: FormGroup = new FormGroup({
        rows: new FormArray([]),
    });

    /**
     * @description Use to notify when the form value changes.
     * -------------------------------------------------
     */
    updateNotifier = new EventEmitter<any>();
    // patchValueNotifier = new EventEmitter<any>();
    // addRowNotifier = new EventEmitter<void>();
    // clearRowNotifier = new EventEmitter<void>();
    // getFormValueNotifier = new EventEmitter<void>();

    constructor(initialColumns: TableFormColumn[] = []) {
        this.columns = initialColumns;
        this.initializeFormGroup();
    }

    /**
     * @description Initialize the FormGroup based on columns.
     */
    private initializeFormGroup() {
        const rowsArray = this.formGroup.get('rows') as FormArray;
        rowsArray.clear(); // Clear existing rows
    }

    /**
     * @description Patch values into the form.
     * @param value - The new value to set for the form.
     */
    patchValue(value: any) {
        const rowsArray = this.formGroup.get('rows') as FormArray;
        rowsArray.clear(); // Clear existing rows

        value.forEach((rowData: any) => {
            const rowGroup = new FormGroup({});
            this.columns.forEach((col) => {
                if (rowData.hasOwnProperty(col.colDef)) {
                    const controlValue =
                        rowData[col.colDef]?.[col.optionValue || '_id'] ||
                        (rowData[col.colDef] != null
                            ? rowData[col.colDef]
                            : '');
                    rowGroup.addControl(
                        col.colDef,
                        new FormControl(controlValue, col.validators || [])
                    );
                }
            });
            rowsArray.push(rowGroup);
        });
        this.updateNotifier.emit();
    }

    /**
     * @description Get the current form value.
     * @returns The current value of the form.
     */
    get value(): any {
        return (this.formGroup.get('rows') as FormArray).getRawValue();
    }

    /**
     * @description Add a new row to the form.
     * @param value - Initial value for the new row (optional).
     */
    addRow(value?: any) {
        const rowGroup = new FormGroup({});
        this.columns.forEach((col) => {
            // if (col.type === 'select-filter') {
            //     if (Array.isArray(col.selectionSource)) {
            //         if (!value) value = [];
            //         this.displayData = col.selectionSource.filter((item: any) => !value.includes(item._id));
            //     }
            // }

            rowGroup.addControl(
                col.colDef,
                new FormControl(
                    value?.[col.colDef] || null,
                    col.validators || []
                )
            );

        });

        (this.formGroup.get('rows') as FormArray).push(rowGroup);
        (this.formGroup.get('rows') as FormArray).markAsDirty();

        this.updateNotifier.emit(value);
    }

    /**
     * @description Clear all rows in the form.
     */
    clearRow() {
        const rowsArray = this.formGroup.get('rows') as FormArray;
        rowsArray.clear();
        this.updateNotifier.emit();
    }

    /**
     * @description Check if the form is valid.
     * @returns True if the form is valid, false otherwise.
     */
    isValid(): boolean {
        return this.formGroup.valid;
    }

    /**
     * @description Check if the form is dirty.
     * @returns True if the form is dirty, false otherwise.
     */
    isDirty(): boolean {
        return this.formGroup.dirty;
    }

    isDisabled(): boolean {
        return this.formGroup.controls['rows'].disabled;
    }

    /**
     * @description Use to partially update class properties.
     * @param config - Partial configuration to update.
     */
    update(config?: Partial<TableFormSetup>) {
        if (config) this.applyConfig(config);
        this.updateNotifier.emit();
    }

    /**
     * @description Recommended for initial class setup.
     * @param config - Initial configuration.
     * @param options - Optional settings for event emission.
     */
    setup(config: Partial<TableFormSetup>, options = { emitEvent: true }) {
        this.applyConfig(config);
        if (options.emitEvent) this.updateNotifier.emit();
    }
    getForm() {
        return this.formGroup.controls['rows'] as FormArray;
    }

    /**
     * @description Apply partial configuration to the class.
     * @param config - Partial configuration to update.
     */
    private applyConfig(config: Partial<TableFormSetup>) {
        Object.assign(this, {
            ...config,
            actionHandlers: {
                ...this.actionHandlers,
                ...config.actionHandlers,
            },
        });

        if (config.columns) {
            this.columns = config.columns;
            this.initializeFormGroup();
        }
    }

    /**
     * @description Get row index.
     * @returns rows index.
     */
    getRowsIndex(): number {
        const rowsArray = this.formGroup.get('rows') as FormArray;
        return rowsArray?.length;
    }
}
