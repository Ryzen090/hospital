import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    Input,
    OnInit,
    ViewChild,
    ViewContainerRef,
} from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-dynamic-menu',
    imports: [CommonModule, TranslateModule, MatTabsModule],
    templateUrl: './dynamic-menu.component.html',
    styleUrl: './dynamic-menu.component.scss',
})
export class DynamicMenuComponent implements AfterViewInit {
    @ViewChild('menuContainer', { read: ViewContainerRef })
    container!: ViewContainerRef;

    @Input() section_title: string = '';
    @Input() displayMenus: any[] = [];
    selected_menu: any;

    constructor(private cdr: ChangeDetectorRef) {}

    ngAfterViewInit() {
        if (this.displayMenus.length > 0) {
            this.onClickMenu(this.displayMenus[0]);
        }
        this.cdr.detectChanges();
    }

    loadComponent(component: any) {
        this.container.clear();
        this.container.createComponent(component);
    }

    async onClickMenu(data: any) {
        this.selected_menu = data?.name;
        this.loadComponent(data.component);
    }
}
