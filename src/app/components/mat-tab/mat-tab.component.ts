import { AsyncPipe, NgComponentOutlet } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    input,
    OnInit,
    Type,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router } from '@angular/router';
import {
    BehaviorSubject,
    catchError,
    EMPTY,
    filter,
    from,
    of,
    ReplaySubject,
    switchMap,
    tap,
} from 'rxjs';
import { ON_PUSH } from '../../helper/global-variable';
import { TabDataService } from '../../services/tab-data.service';
import { TabEventBus } from '../../services/tab-event-bus.service';
import { ITab } from '../../types/tab';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-mat-tab',
    imports: [
        MatTabsModule,
        NgComponentOutlet,
        MatProgressSpinnerModule,
        AsyncPipe,
        MatCardModule,
        TranslateModule
    ],
    templateUrl: 'mat-tab.component.html',
    providers: [TabDataService],
    changeDetection: ON_PUSH,
})
export class MatTabComponent implements OnInit {
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);
    private readonly destroyRef = inject(DestroyRef);
    private readonly tabDataService = inject(TabDataService);
    private readonly eventBus = inject(TabEventBus);

    private componentCache = new Map<string, Type<unknown>>();

    tabsSig = input.required<ITab[]>({ alias: 'tabs' });
    dataSig = input<unknown>(null, { alias: 'data' });
    queryParamSig = input<string>('', { alias: 'queryParam' });
    suffixPathSig = input<string>('', { alias: 'suffixPath' });

    /**
     * @Action on tab change
     * For tabs that have route navigation in their component
     * its role is to clear an unrelated URL path with another tab component on a tab change event.
     *
     * Computed signal that dynamically calculates the base route URL based on:
     * 1. Current router URL (without query parameters)
     * 2. A configurable segment length (from baseUrlLengthSig)
     *
     * Example usage:
     * - Current URL: '/consultation/patient-visit/detail/123/create?param=1'
     * - baseUrlLengthSig() returns 4
     * - Result: '/consultation/patient-visit/detail/123'
     */
    baseUrlLengthSig = input<number>(0, { alias: 'baseUrlLength' });
    private readonly baseRouteSig = computed(() => {
        // 1. Remove query parameters from the current URL
        // Example: '/path/to/route?query=1' → '/path/to/route'
        const pathWithoutQuery = this.router.url.split('?')[0];

        // 2. Split the path into segments
        // Example: '/path/to/route' → ['', 'path', 'to', 'route']
        const segments = pathWithoutQuery.split('/');

        const suffixRoute: string = this.suffixPathSig()
            ? `/${this.suffixPathSig()}`
            : '';
        // If baseUrlLengthSig has value, slice the segments array
        // Note: +1 because array slicing is exclusive and we want to include the base segment
        // Example: baseUrlLengthSig()=2 → segments.slice(0,3)
        const newRoute: string =
            segments.slice(0, this.baseUrlLengthSig() + 1).join('/') +
            suffixRoute;

        // 3. Return either a sliced path or null based on baseUrlLengthSig
        return !!this.baseUrlLengthSig() ? newRoute : null;
    });

    enableTabsSig = computed(() =>
        this.tabsSig().filter(
            (tab) =>
                (!tab?.permission && tab?.permission !== false) ||
                !!tab?.permission
        )
    );
    tabNameSig = computed(() =>
        this.queryParamSig() ? 'tab' + this.queryParamSig() : 'tab'
    );

    protected activeLink: string | null = null;
    protected readonly loading$ = new BehaviorSubject<boolean>(false);
    protected readonly activeComponent$ =
        new BehaviorSubject<Type<unknown> | null>(null);
    private readonly tabChange$ = new ReplaySubject<string>();

    constructor() {
        effect(() => {
            const data = this.dataSig();
            if (data) {
                this.tabDataService.updateData(data);
                this.tabDataService.updateDataMap(this.tabNameSig(), data);
            }
        });

        // Listen for external tab events
        this.eventBus.events$
            .pipe(
                filter((event) => event.event === 'RELOAD_TABS'),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.refreshCurrentTab());
    }

    ngOnInit(): void {
        this.validateTabs();
        this.setInitialActiveTab();
        this.setupTabChangeListener();
    }

    onTabChange(tabId: string): void {
        const scopedTabId = tabId;
        if (scopedTabId === this.activeLink) return;

        this.activeLink = scopedTabId;
        this.tabChange$.next(tabId);

        if (this.baseRouteSig()) {
            this.router.navigate([this.baseRouteSig()], {
                queryParams: { [this.getTabParamKey()]: tabId },
                queryParamsHandling: 'merge',
                replaceUrl: true,
            });
        } else {
            this.router.navigate([], {
                queryParams: { [this.getTabParamKey()]: tabId },
                queryParamsHandling: 'merge',
                replaceUrl: true,
            });
        }
    }

    refreshCurrentTab(): void {
        if (this.activeLink) {
            const baseTabId = this.activeLink.replace(
                `${this.tabNameSig()}_`,
                ''
            );
            this.tabChange$.next(baseTabId);
        }
    }



    private getTabParamKey(): string {
        return `${this.tabNameSig()}`;
    }

    private validateTabs(): void {
        if (!this.enableTabsSig()?.length) {
            throw new Error(
                'MatTabComponent requires at least one enabled tab.'
            );
        }
    }

    private setInitialActiveTab(): void {
        const tabParam = this.route.snapshot.queryParamMap.get(
            this.getTabParamKey()
        );
        const defaultTab = this.enableTabsSig()[0]._id;
        const initialTabId = tabParam || defaultTab;
        this.activeLink = initialTabId;

        // Immediately trigger the tab change
        this.tabChange$.next(initialTabId);

        // If there's a mismatch between URL and default, update URL
        if (!tabParam && defaultTab) {
            this.router.navigate([], {
                queryParams: { [this.getTabParamKey()]: defaultTab },
                queryParamsHandling: 'merge',
                replaceUrl: true,
            });
        }
    }

    private setupTabChangeListener(): void {
        this.tabChange$
            .pipe(
                tap(() => {
                    this.loading$.next(true);
                    this.activeComponent$.next(null);
                }),
                switchMap((tabId) => {
                    return this.loadTabComponent(tabId);
                }),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe({
                next: (component) => {
                    this.activeComponent$.next(component);
                    this.loading$.next(false);
                },
                error: () => this.loading$.next(false),
            });
    }

    private loadTabComponent(tabKey: string) {
        const cachedComponent = this.componentCache.get(tabKey);
        if (cachedComponent) {
            return of(cachedComponent);
        }

        const tab = this.enableTabsSig().find((t) => t._id === tabKey);
        if (!tab?.loadComponent) {
            return EMPTY;
        }

        return from(tab.loadComponent()).pipe(
            tap((component) => this.componentCache.set(tabKey, component)),
            catchError(() => EMPTY)
        );
    }
}
