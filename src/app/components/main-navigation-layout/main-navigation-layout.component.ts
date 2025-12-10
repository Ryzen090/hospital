import {
    BreakpointObserver,
    Breakpoints,
    LayoutModule,
} from '@angular/cdk/layout';
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectorRef, Component, Renderer2 } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import {
    LangChangeEvent,
    TranslateModule,
    TranslateService,
} from '@ngx-translate/core';
import { Subject, takeUntil } from 'rxjs';
import { ScrollStatus } from 'smooth-scrollbar/interfaces';
import { ContainerSmoothScrollDirective } from '../../directives/container-smooth-scroll.directive';
import { EmpFullNamePipe } from '../../pipes/emp-full-name.pipe';
import { SafePipe } from '../../pipes/safe.pipe';
import { AuthService } from '../../services/auth.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { NavigationService } from '../../services/navigation.service';
import { RoleCheckerService } from '../../services/role-checker.service';
import { UtilService } from '../../services/util.service';
import { LANG } from '../../types/core/lang.enum';
import { MenuItem } from '../../types/core/menu-item';
import { LocalStorageEnum } from '../../types/enums/local-storage.enum';
import { HeaderTitle } from '../../types/header-title';
import { IUser } from '../../types/user';
import { BreadcrumbsComponent } from '../breadcrumbs/breadcrumbs.component';
import { IconButtonComponent } from '../icon-button/icon-button.component';
import { MainNavigationMenuComponent } from '../main-navigation-menu/main-navigation-menu.component';
import { UserImageComponent } from '../user-image/user-image.component';

@Component({
    selector: 'app-main-navigation-layout',
    templateUrl: './main-navigation-layout.component.html',
    styleUrl: './main-navigation-layout.component.scss',
    imports: [
        LayoutModule,
        RouterOutlet,
        TranslateModule,
        MatDividerModule,
        MatListModule,
        MatTooltipModule,
        MatIconModule,
        MatToolbarModule,
        MatMenuModule,
        EmpFullNamePipe,
        MainNavigationMenuComponent,
        UserImageComponent,
        ContainerSmoothScrollDirective,
        BreadcrumbsComponent,
        NgTemplateOutlet,
        // ButtonComponent,
        IconButtonComponent,
    ],
    providers: [SafePipe],
})
export class MainNavigationLayoutComponent {
    isDesktop!: boolean;
    isSmallScreenLaptop!: boolean;
    isTablet!: boolean;
    isHandset!: boolean;

    isContentScrolled!: boolean;
    scrollToTop: boolean = false;
    displayMenuItems: MenuItem[] = [];

    isScrolled!: boolean;
    menuState: 'open' | 'close' = 'close';
    user!: any;
    lang: LANG;
    permissions: string[] = [];
    title: HeaderTitle | null = null;
    showActionButton: boolean = false;
    readonly LANG = LANG;

    isSidebarOpen: boolean = true;
    isPeeking = false;
    userClosedSidebar = false;
    hoverThreshold = 10;
    openDelay = 0;
    closeDelay = 0;
    private mouseMoveListener?: () => void;
    private closeTimeout?: any;
    private isMouseInsideSidebar = false;

    private _destroyed = new Subject<void>();
    constructor(
        public util: UtilService,
        private localStorageService: LocalStorageService,
        private navigationService: NavigationService,
        private translate: TranslateService,
        private _cd: ChangeDetectorRef,
        private _router: Router,
        private br: BreakpointObserver,
        private authService: AuthService,
        private renderer: Renderer2,
        private roleCheckerService: RoleCheckerService
    ) {
        roleCheckerService.SetPermissions([]);
        this.lang = this.translate.currentLang as LANG;
        this.translate.onLangChange
            .pipe(takeUntil(this._destroyed))
            .subscribe((event: LangChangeEvent) => {
                this.lang = event.lang as LANG;
            });
        this.authService
            .getUserInfo()
            .pipe(takeUntil(this._destroyed))
            .subscribe(async (res: IUser) => {
                this.user = res;
                if (res?.user_credentials?.roles?.permissions?.length! > 0) {
                    const permission =
                        res?.user_credentials?.roles?.permissions || [];
                    this.localStorageService.setArray(
                        LocalStorageEnum.permissions,
                        permission
                    );
                    roleCheckerService.SetPermissions(permission);
                    this.getMenuItems();
                }
                await this.getMenuItems();
                this._updateActive(
                    this._router.url.slice(1).split('/').shift()!
                );
            });

        this.util.showActionButton
            .pipe(takeUntil(this._destroyed))
            .subscribe((res) => {
                this.showActionButton = !!res;
            });

        this.permissions = localStorageService.getArray(
            LocalStorageEnum.permissions
        );
    }

    ngOnInit(): void {
        this._router.events.pipe(takeUntil(this._destroyed)).subscribe((ev) => {
            if (ev instanceof NavigationEnd) {
                const root = ev.url.slice(1).split('/').shift()!;
                this._updateActive(root);
            }
        });

        this.util.headerTitle.subscribe((title) => {
            this.title = title;
        });

        this.br
            .observe(Breakpoints.Handset)
            .pipe(takeUntil(this._destroyed))
            .subscribe((response) => {
                this.isHandset = response.matches;
                this.isSidebarOpen = !this.isHandset;
                this.userClosedSidebar = !this.isSidebarOpen;
            });

        this.br
            .observe(Breakpoints.Tablet)
            .pipe(takeUntil(this._destroyed))
            .subscribe((response) => {
                this.isTablet = response.matches;
                this.isSidebarOpen = !this.isTablet;
                this.userClosedSidebar = !this.isSidebarOpen;
            });

        this.br
            .observe([Breakpoints.Large])
            .pipe(takeUntil(this._destroyed))
            .subscribe((response) => {
                this.isSmallScreenLaptop = response.matches;
            });

        this.br
            .observe([Breakpoints.XLarge])
            .pipe(takeUntil(this._destroyed))
            .subscribe((response) => {
                this.isDesktop = response.matches;
            });
    }

    private _updateActive(root: string) {
        const active = this.displayMenuItems.find((menu) => menu.root === root);
        if (Boolean(active)) {
            if (!active!.expanded) {
                active!.expanded = true;
                this._cd.detectChanges();
            }
        }
    }

    private traverseMenuItems(menuItems: MenuItem[]) {
        return menuItems.filter((item) => {
            if (item.children) {
                item.children = this.traverseMenuItems(item.children);
            }
            return true;
        });
    }

    async getMenuItems() {
        const menuItems = this.navigationService.getMenuItems();
        this.displayMenuItems = this.traverseMenuItems(menuItems);
    }

    onToggleMenu(): void {
        this.isSidebarOpen = !this.isSidebarOpen;
        this.util.menuChange.emit(this.isSidebarOpen);
        this.isPeeking = false;

        if (!this.isSidebarOpen) {
            this.userClosedSidebar = true;
            this.startMouseTracking();
        } else {
            this.userClosedSidebar = false;
            this.stopMouseTracking();
        }
    }

    onCloseMenu(): void {
        this.isSidebarOpen = false;
        this.util.menuChange.emit(this.isSidebarOpen);
    }

    onMenuScroll(e: ScrollStatus): void {
        let scrolled = e.offset.y > 0;
        if (this.isScrolled != scrolled) {
            this.isScrolled = scrolled;
            this._cd.detectChanges();
        }
    }

    onClickMenu() {
        if (this.isSidebarOpen) {
            // this.isMenuIcon = this.isHandset || this.isTablet;
        }
    }

    onScroll(status: any): void {
        let scrolled = status.offset.y > 200;
        if (this.isContentScrolled != scrolled) {
            this.isContentScrolled = scrolled;
            this._cd.detectChanges();
        }

        this.util.navigationScroll.emit(status);
    }

    onScrollLoaded(scroll: any): void {
        this.util.navigationScrollRef = scroll;
    }

    moveTop() {
        this.util.navigationScrollRef.scrollTo(0, 0, 350);
        this.util.navigationScrollRef.setMomentum(0, 1);
    }

    onLogout() {
        this.authService.logout();
    }

    onMouseEnterSidebar() {
        this.isMouseInsideSidebar = true;
        clearTimeout(this.closeTimeout); // Prevent unintended closing
    }

    onMouseLeaveSidebar() {
        this.isMouseInsideSidebar = false;
        if (this.userClosedSidebar) {
            this.closeTimeout = setTimeout(() => {
                if (!this.isMouseInsideSidebar) {
                    this.isSidebarOpen = false;
                    this.isPeeking = false;
                    this.startMouseTracking();
                }
            }, this.closeDelay);
        }
    }

    startMouseTracking() {
        this.stopMouseTracking();

        this.mouseMoveListener = this.renderer.listen(
            'document',
            'mousemove',
            (event: MouseEvent) => {
                if (
                    event.clientX <= this.hoverThreshold &&
                    !this.isMouseInsideSidebar
                ) {
                    if (!this.isSidebarOpen && !this.isPeeking) {
                        this.isPeeking = true;

                        setTimeout(() => {
                            if (this.isPeeking) {
                                setTimeout(() => {
                                    this.isSidebarOpen = true;
                                    this.isPeeking = false;
                                }, this.openDelay);
                            }
                        }, 300);
                    }
                } else if (!this.isMouseInsideSidebar) {
                    this.isPeeking = false;
                    this.onMouseLeaveSidebar();
                }
            }
        );
    }

    stopMouseTracking() {
        if (this.mouseMoveListener) {
            this.mouseMoveListener();
            this.mouseMoveListener = undefined;
        }
    }

    onClickManageAccount() {
        const manageAcc = {
            isManageAccount: true,
        };
        this._router.navigate(
            ['human-resources/staff-list/detail', this.user._id],
            { state: manageAcc }
        );
    }

    ngOnDestroy(): void {
        this._destroyed.next();
        this._destroyed.complete();
    }
}
