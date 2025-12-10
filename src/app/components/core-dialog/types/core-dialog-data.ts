import { Type } from "@angular/core";

export interface CoreDialogData<T> {
    title: string;
    component: Type<any>;
    componentData?: any;
}
