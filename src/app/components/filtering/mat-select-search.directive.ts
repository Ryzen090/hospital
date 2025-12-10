import { DOCUMENT } from '@angular/common';
import {
    ComponentRef,
    DestroyRef,
    Directive,
    inject,
    Input,
    OnInit,
    OutputRefSubscription,
    Renderer2,
    ViewContainerRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatSelect } from '@angular/material/select';
import {
    debounceTime,
    distinctUntilChanged,
    filter,
    fromEvent,
    takeUntil,
} from 'rxjs';
import { SearchbarComponent } from './searchbar.component';

@Directive({
    selector: '[appMatSelectSearch]',
})
export class MatSelectSearchDirective implements OnInit {
    private readonly matSelect = inject(MatSelect);
    private readonly renderer = inject(Renderer2);
    private readonly viewContainerRef = inject(ViewContainerRef);
    private readonly destroyRef = inject(DestroyRef);
    private readonly document = inject(DOCUMENT);

    @Input() hasSearch: boolean = false;

    private panel: HTMLElement | null = null;
    private searchbarElement: HTMLElement | null = null;
    private componentRef: ComponentRef<SearchbarComponent> | null = null;

    private clearSigSubscription: OutputRefSubscription | null = null;

    ngOnInit(): void {
        if (this.hasSearch) this.setupSelectOpenListener();
    }

    private setupSelectOpenListener(): void {
        this.matSelect.openedChange
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((opened) => {
                if (opened) this.initializeSearch();
                else this.cleanupSearch();
            });
    }

    private initializeSearch(): void {
        this.panel = this.findPanelElement();

        if (!this.panel) {
            console.warn('MatSelect panel not found');
            return;
        }

        this.ensureSearchbarExists();
        this.setupSearchInputListener();
    }

    private findPanelElement(): HTMLElement | null {
        return this.document.querySelector(
            '.select-overlay-container-none-search'
        ) as HTMLElement;
    }

    private ensureSearchbarExists(): void {
        // Find the searchbar element in the panel
        this.searchbarElement = this.panel?.querySelector(
            '.searchbar'
        ) as HTMLElement;

        // If the searchbar element doesn't exist, create a new instance of the
        // SearchbarComponent
        if (!this.searchbarElement && this.panel) {
            // Create a new instance of the SearchbarComponent
            this.componentRef =
                this.viewContainerRef.createComponent(SearchbarComponent);

            // Create an OutputRefSubscription to listen to the clearSig signal
            // emitted by the SearchbarComponent
            this.clearSigSubscription =
                this.componentRef.instance.clearSig.subscribe(() => {
                    // When the clearSig signal is emitted, reset the search field
                    this.filterOptions('');
                });

            // Get the searchbar element from the component
            this.searchbarElement = this.componentRef.location.nativeElement;

            // Insert the searchbar element into the panel
            this.renderer.insertBefore(
                this.panel,
                this.searchbarElement,
                this.panel.firstChild
            );
        }
    }

    private setupSearchInputListener(): void {
        const searchInputElement =
            this.searchbarElement?.querySelector('input');

        if (!searchInputElement) {
            console.warn('Search input element not found');
            return;
        }

        fromEvent(searchInputElement, 'input')
            .pipe(
                debounceTime(300),
                distinctUntilChanged(),
                takeUntil(
                    this.matSelect.openedChange.pipe(
                        filter((isOpen: boolean) => !isOpen)
                    )
                )
            )
            .subscribe(() => {
                this.filterOptions(searchInputElement.value || '');
            });
    }

    private cleanupSearch(): void {
        if (this.componentRef) {
            this.componentRef.destroy();
            this.componentRef = null;
        }

        if (this.clearSigSubscription) {
            this.clearSigSubscription.unsubscribe();
            this.clearSigSubscription = null;
        }

        this.searchbarElement = null;
        this.panel = null;
        this.filterOptions('');
    }

    /**
     * @param searchValue The search term to filter by
     */
    private filterOptions(searchValue: string): void {
        if (!this.matSelect?.options) {
            return;
        }

        const searchTerm = searchValue?.trim().toLowerCase() || '';
        const options = this.matSelect.options.toArray();

        options.forEach((option) => {
            if (!option?._getHostElement) {
                return;
            }

            const hostElement = option._getHostElement();
            if (!hostElement) {
                return;
            }

            const optionText = option.viewValue?.toLowerCase() ?? '';
            const isVisible =
                searchTerm === '' || optionText.includes(searchTerm);

            // Set the display property of the host element to either show
            // or hide it based on whether the search term matches the option text
            hostElement.style.display = isVisible ? '' : 'none';

            // Add or remove the "filtered-out" class from the host element
            // to visually indicate that it is hidden due to the search filter
            hostElement.classList.toggle('filtered-out', !isVisible);

            // Ensure the aria-hidden attribute is set correctly for accessibility
            hostElement.setAttribute('aria-hidden', String(!isVisible));
        });
    }
}
