import {
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    output,
    ViewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
    selector: 'app-searchbar',
    imports: [
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
    ],
    template: `
        <mat-form-field class="w-100 searchbar filtering__searchbar">
            <input #searchbar matInput placeholder="Search..." />

            @if(searchbar?.value) {
            <button
                mat-icon-button
                matSuffix
                (click)="clearSearchbar()"
                color="base"
                type="button"
            >
                <mat-icon>close</mat-icon>
            </button>
            }
        </mat-form-field>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchbarComponent {
    @ViewChild('searchbar') searchbar!: ElementRef;
    clearSig = output();

    // Method to clear the searchbar and trigger the input event
    clearSearchbar(): void {
        this.searchbar.nativeElement.value = '';
        this.clearSig.emit();

        // const inputEvent = new Event('input'); // Create an input event
        // this.searchbar.nativeElement.dispatchEvent(inputEvent); // Dispatch the event to trigger (input) binding
    }
}
