import { AbstractControlOptions, FormControl, FormGroup, ValidatorFn } from "@angular/forms";
import { Observable } from "rxjs";

export interface TableFormColumn {
    /**
     * @description Unique identifier for the column.
     */
    colDef: string;

    /**
     * @description Title of the column (can be localized).
     */
    title: string | Array<string>;

    /**
     * @description Type of the column (defines the input type or behavior).
     */
    type:
    | 'input-text'
    | 'input-number'
    | 'select'
    | 'select-filter'
    | 'auto-complete'
    | 'date'
    | 'checkbox'
    | 'radio'
    | 'textarea'
    | 'readonly';

    /**
     * @description CSS class for styling the column.
     */
    class?: string;

    /**
     * @description Width of the column (in pixels or percentage).
     */
    width?: number;

    /**
     * @description Validators for the form control.
     */
    validators?: ValidatorFn | ValidatorFn[] | AbstractControlOptions;

    /**
     * @description URL or function to fetch data for select or auto-complete options.
     */
    selectFilterSource?: string; // URL for select filter data
    autoCompleteSource?: string; // URL for auto-complete data
    selectionSource?: Array<any> | ((element: any) => Promise<any[]>); // Function or array for fetching data
    fetchSelectionData?: () => Observable<any>;
    displayWithCode?: boolean;

    /**
     * @description Key for the value of the options in a select or auto-complete.
     */
    optionValue?: string; // <mat-option [value]="element[col.optionValue]">

    /**
     * @description Key for the value to display in a select or auto-complete.
     */
    selectionValue?: string;

    /**
     * @description Key or function to display the value in the UI.
     */
    selectionDisplayValue?: string | ((element: any) => any);

    /**
     * @description Callback function triggered when the value of the control changes.
     */
    onChange?: ((element: TableFormColumnChange) => any);

    /**
     * @description Whether the column should be sticky at the start.
     */
    sticky?: boolean;

    /**
     * @description Whether the column should be sticky at the end.
     */
    stickyEnd?: boolean;

    /**
     * @description Whether the column is visible (can be dynamically controlled).
     */
    visible?: boolean;

    /**
     * @description Default value for the column (used for initialization).
     */
    defaultValue?: any;

    /**
     * @description Error messages or validation hints for the column.
     */
    errorMessages?: { [key: string]: string };

    /**
     * @description Whether the column is disabled (can be dynamically controlled).
     */
    disable?: boolean;
}

export interface TableFormColumnChange {
    control: FormControl;
    formGroup: FormGroup;
    data?: any;
}
