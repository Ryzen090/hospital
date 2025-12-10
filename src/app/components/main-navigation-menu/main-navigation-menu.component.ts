import { trigger, transition, style, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    EventEmitter,
    Input,
    NgZone,
    Output,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTreeModule } from '@angular/material/tree';
import { RouterModule, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ScrollStatus } from 'smooth-scrollbar/interfaces';
import { MenuItem } from '../../types/core/menu-item';
import SmoothScrollbar from 'smooth-scrollbar';
import { EventEmitTriggerService } from '../../services/event-emit-trigger.service';

@Component({
    selector: 'app-main-navigation-menu',
    templateUrl: './main-navigation-menu.component.html',
    styleUrl: './main-navigation-menu.component.scss',
    animations: [
        trigger('subItem', [
            transition(':enter', [
                style({
                    transform: 'translateX(-50px)',
                    opacity: 0,
                    height: 0,
                }),
                animate(
                    '.2s ease',
                    style({
                        transform: 'translateX(0px)',
                        opacity: 1,
                        height: '*',
                    })
                ),
            ]),
            transition(':leave', [
                animate(
                    '.2s ease',
                    style({
                        transform: 'translateX(-50px)',
                        opacity: 0,
                        height: 0,
                    })
                ),
            ]),
        ]),
    ],
    imports: [
        CommonModule,
        TranslateModule,
        MatListModule,
        MatTooltipModule,
        RouterModule,
        RouterLinkActive,
        MatIconModule,
        MatButtonModule,
        MatTreeModule,
        MatCardModule,
        MatDividerModule,
        MatToolbarModule,
    ],
})
export class MainNavigationMenuComponent {
    @Input() isMenuIcon?: boolean;
    @Input() isHandset?: boolean;
    @Input() isTablet?: boolean;
    @Input() menu: MenuItem[] = new Array();

    @Output() menuClick: EventEmitter<void> = new EventEmitter();
    @Output() scrollbar: EventEmitter<ScrollStatus> = new EventEmitter();
    eventData: boolean = false;
    totalNssf: number = 0;

    constructor(
        private el: ElementRef,
        private _ngZone: NgZone,
        private _cdr: ChangeDetectorRef,
        private _eventTriggerService: EventEmitTriggerService
    ) {
        this._eventTriggerService.eventEmitter.subscribe((data) => {
            this.eventData = data;
            if (this.eventData == true) {
                this.getNssfCount();
            }
            this._cdr.detectChanges();
        });
    }

    ngOnInit(): void {
        this.getNssfCount();
    }

    private getNssfCount() {}

    onClickMenu(menu?: any): void {
        if (menu.path === 'receptionist/nssf-visit') {
            this.getNssfCount();
        }

        this.menuClick.emit();
    }

    ngAfterViewInit(): void {
        this._ngZone
            .runOutsideAngular(() =>
                SmoothScrollbar.init(this.el.nativeElement)
            )
            .addListener((e) => {
                this.scrollbar.emit(e);
            });
    }

    toggleExpendMenu(menu: MenuItem): void {
        menu.expanded = !menu.expanded;
    }
}
