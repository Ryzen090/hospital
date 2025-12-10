import { Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, filter } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TabEventBus {
    private tabEvents = new Subject<{
        source: string;
        event: string;
        payload?: unknown;
    }>();
    events$ = this.tabEvents.asObservable();

    emit(source: string, event: string, payload?: unknown) {
        this.tabEvents.next({ source, event, payload });
    }
}
