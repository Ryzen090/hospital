import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { TranslateModule } from '@ngx-translate/core';
import { LocalizePipePipe } from '../../pipes/localize-pipe.pipe';

@Component({
    selector: 'app-vertical-tab',
    imports: [CommonModule, TranslateModule, MatTabsModule, LocalizePipePipe],
    templateUrl: './vertical-tab.component.html',
    styleUrl: './vertical-tab.component.scss',
})
export class VerticalTabComponent implements OnInit {
    @Input() records: any;
    @Input() title: string = '';
    @Input() useLocalizePipe?: boolean;
    @Input() isMenu?: boolean;
    @Output() onSelected: EventEmitter<any> = new EventEmitter();
    selected_rec: any;

    constructor() {}

    ngOnInit(): void {
        this.selected_rec = this.records[0];
        this.onSelected.emit(this.selected_rec)
    }

    onSelectEvent(data: any) {
        this.selected_rec = data;
        this.onSelected.emit(this.selected_rec);
    }

}
