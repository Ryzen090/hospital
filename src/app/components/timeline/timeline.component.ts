import { AfterViewInit, ChangeDetectorRef, Component, inject, input, Input, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LocalizePipePipe } from "../../pipes/localize-pipe.pipe";
import { TimePipe } from "../../pipes/time-pipe.pipe";
import { TranslateObjectPipe } from "../../pipes/translate-object.pipe";
import { EmptyListComponent } from "../empty-list/empty-list.component";

@Component({
  selector: 'app-timeline',
  imports: [
    TranslateModule,
    LocalizePipePipe,
    TimePipe,
    TranslateObjectPipe,
    EmptyListComponent
],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss'
})
export class TimelineComponent implements AfterViewInit {
    @Input() timelineEvents: any[] = [];

    section_title = input<string>('');
    active_timeline: any;

    private _cd = inject(ChangeDetectorRef);
    ngAfterViewInit() {
        this.active_timeline = this.timelineEvents[0];
        this._cd.detectChanges();
    }

}
