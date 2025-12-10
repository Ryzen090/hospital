import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    input,
    output
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ON_PUSH } from '../../../../helper/global-variable';
import { ITabLink } from '../../../../types/tab';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-mat-tab-router-link',
    imports: [
        CommonModule,
        MatTabsModule,
        RouterLink,
        RouterLinkActive,
        MatIconModule,
        TranslateModule
    ],
    templateUrl: './mat-tab-router-link.component.html',
    styleUrl: './mat-tab-router-link.component.scss',
    changeDetection: ON_PUSH,
})
export class MatTabRouterLinkComponent {
    tabsSig = input.required<ITabLink[]>({ alias: 'tabs' });
    tabClickSig = output<ITabLink>({ alias: 'tabClick' });

    enableTabsSig = computed(() =>
        this.tabsSig().filter(
            (tab) =>
                (!tab?.permission && tab?.permission !== false) ||
                !!tab?.permission
        )
    );
}
