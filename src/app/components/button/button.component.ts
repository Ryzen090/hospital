import { CommonModule, NgClass } from '@angular/common';
import { Component, Input, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-button',
    templateUrl: './button.component.html',
    styleUrl: './button.component.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        MatButtonModule,
        MatIconModule,
        MatTooltipModule,
        TranslateModule,
        NgClass
    ],
})
export class ButtonComponent {
    @Input() color: string = 'primary';
    @Input() tooltip?: string;
    @Input() class?: string;
    @Input() icon?: string;
    @Input() svgIcon?: string;
    @Input() reverse?: boolean = false; // use to reverse order between icon and text
}
