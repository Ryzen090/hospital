import { Injectable } from '@angular/core';
import { BehaviorSubject, EMPTY } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TabDataService {
    private dataSubject = new BehaviorSubject<any>(null);

    data$ = this.dataSubject.asObservable();

    private dataMap = new Map<string, BehaviorSubject<unknown>>();

    updateData(data: any) {
        this.dataSubject.next(data);
    }

    updateDataMap(instanceId: string, data: unknown) {
        if (!this.dataMap.has(instanceId)) {
            this.dataMap.set(instanceId, new BehaviorSubject(data));
        } else {
            this.dataMap.get(instanceId)!.next(data);
        }
    }

    getData$(instanceId: string) {
        return this.dataMap.get(instanceId)?.asObservable() ?? EMPTY;
    }
}
