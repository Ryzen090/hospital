import { TableColumn } from "./table-column";

// Omit<TableColumn, 'colDef' | 'title'> : Removes colDef and title from TableColumn.
export type SubValueType = Omit<TableColumn, 'colDef' | 'title'>;
