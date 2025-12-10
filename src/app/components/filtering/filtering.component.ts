import { AsyncPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    inject,
    input,
    OnInit,
    output,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Params } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { EMPTY, Observable } from 'rxjs';
import { ContainerSmoothScrollDirective } from '../../directives/container-smooth-scroll.directive';
import { TranslateObjectPipe } from '../../pipes/translate-object.pipe';
import { IFilter } from '../../types/filter';
import { ISampleObject } from '../../types/object';
import { FormSelectModule } from '../form-select/form-select.module';
import { FilteringDataPipe } from './filtering-data.pipe';
import { MatSelectSearchDirective } from './mat-select-search.directive';

@Component({
    selector: 'app-filtering',
    imports: [
        FormSelectModule,
        TranslateObjectPipe,
        TranslateModule,
        MatIconModule,
        ContainerSmoothScrollDirective,
        FormSelectModule,
        AsyncPipe,
        FilteringDataPipe,
        MatInputModule,
        MatButtonModule,
        MatSelectSearchDirective,
    ],
    templateUrl: './filtering.component.html',
    styleUrl: './filtering.component.scss',
    providers: [TranslateObjectPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilteringComponent implements OnInit {
    readonly translate = inject(TranslateService);
    private readonly cdr = inject(ChangeDetectorRef);

    serviceSig = input<Observable<unknown>>(EMPTY);
    enableSearchFilterKeySig = input<string[]>([]); // key of api fields: ['sectors', 'status', ...];
    hasInputSearchSig = input<boolean>(true); // enable or disable main search input

    filterEventSig = output<Params>();

    params: Params = {};

    searchValue: string = '';

    baseOptionData: ISampleObject = {
        name: 'ទាំងអស់',
        name_en: 'All',
    };

    timeout: ReturnType<typeof setTimeout> | null = null;

    ngOnInit(): void {
        this.searchValue = this.params['search'] ?? '';
    }

    onSelectOption(data: IFilter, child: ISampleObject | null): void {
        data.selected = child;
        this.params = {
            ...this.params,
            [data.label]: child?._id ?? null,
            page: 1,
        };
        this.filterEventSig.emit(this.params);
    }

    onInputSearch(event: Event): void {
        clearTimeout(this.timeout!);
        this.timeout = setTimeout(() => {
            const value: string = (event.target as HTMLInputElement)?.value;
            this.searchValue = value;
            this.params = { ...this.params, search: this.searchValue, page: 1 };
            this.filterEventSig.emit(this.params);
            this.cdr.markForCheck();
        }, 300);
    }

    onClearSearch(): void {
        this.searchValue = '';
        this.params = { ...this.params, search: '' };
        this.filterEventSig.emit(this.params);
    }
}
