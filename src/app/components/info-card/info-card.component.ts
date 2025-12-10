import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-info-card',
    imports: [
        CommonModule,
        TranslateModule
    ],
    templateUrl: './info-card.component.html',
    styleUrl: './info-card.component.scss',
})
export class InfoCardComponent {
    @Input() title: string = '';
    @Input() data: { label: string; value: string }[] = [];
    @Input() colSize: string = 'col-md-4';
}
