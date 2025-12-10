import { Type } from '@angular/core';

export interface ITab {
    _id: string;
    label: string;
    disabled?: boolean;
    loadComponent?: () => Promise<Type<any>>;
    permission?: boolean;
}

export interface ITabLink {
    label: string;
    route: string | any[];
    icon?: string;
    data?: any;
    permission?: boolean;
}
