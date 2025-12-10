import { EventEmitter, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })

export class EventEmitTriggerService {

  eventEmitter = new EventEmitter<boolean>();

  emitEvent(data: boolean) {
    this.eventEmitter.emit(data);
  }

}
