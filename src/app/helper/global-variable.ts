import { ChangeDetectionStrategy } from '@angular/core';
import { ISampleObject } from '../types/object';

//PASSWORD
export const PASSWORD_REGEX: RegExp = new RegExp(
    /^(?=\S*$)(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()\-__+.]).{8,}$/
);

//PHONE NUMBER
export const PHONE_NUMBER_REGEX: RegExp = new RegExp(
    /^(?:\+855|0)([0-9]{8,12})$/
);

// CHANGE DETECTION
export const ON_PUSH = ChangeDetectionStrategy.OnPush;

// BASE DATA OPTION
export const BASE_OPTION_DATA: ISampleObject = {
    name: '-- None --',
    name_en: '-- None --',
};

// NULL AS NUMBER
export const NULL_AS_NUMBER: number | null = null;