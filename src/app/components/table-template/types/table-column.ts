import { SubValueType } from "./sub-value-type";

export interface TableColumn {
  colDef: string;
  title: string | Array<string>;
  value: string | ((element: any) => any);
  subValue?: SubValueType;
  disabled?: boolean;
  class?: string;
  useDatePipe?: boolean;
  datePipeFormat?: string;
  excelDatePipeFormat?: string;

  useTimePipe?: boolean;

  useBadge?: boolean;
  badgePrefix?: string;
  useStatus?:boolean;
  useGender?: boolean;
  useNumberFormat?: boolean;
  sticky?: boolean;
  stickyEnd?: boolean;

  useBarcode?: boolean;

  customTemplate?: boolean;
  // export?: boolean;

  /**
   * @description
   * List configuration for exporting excel
   */
  excelConfig?: {
    export?: boolean;
    // alignment?: {
    //   vertical?: 'top' | 'middle' | 'bottom' | 'distributed' | 'justify';
    //   horizontal?: 'left' | 'center' | 'right' | 'fill' | 'justify' | 'centerContinuous' | 'distributed';
    // };
  };

  /**
   * @description
   * Provide suffix to number to make more meaning.
   * Accept string translate Eg: 'general.people'
   * Eg: [01នាក់, 23គ្រឿង,​....]
   */
  numberFormatSuffix?: string;
  numberFormatPrefix?: string;
}
