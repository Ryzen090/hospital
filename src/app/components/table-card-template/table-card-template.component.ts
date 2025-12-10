import { CommonModule } from '@angular/common';
import { Component, EventEmitter, input, OnDestroy, OnInit, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Subject, takeUntil } from 'rxjs';
import { LangChangeEvent, TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslateObjectPipe } from '../../pipes/translate-object.pipe';
import { LANG } from '../../types/core/lang.enum';
import { LocalizePipePipe } from "../../pipes/localize-pipe.pipe";
import { TimePipe } from "../../pipes/time-pipe.pipe";
import { AgeGenderPipe } from "../../pipes/ageGender-pipe.pipe";
import { EmptyListComponent } from "../empty-list/empty-list.component";
import { MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-table-card-template',
  imports: [
    CommonModule,
    TranslateModule,
    MatCardModule,
    LocalizePipePipe,
    TimePipe,
    AgeGenderPipe,
    EmptyListComponent,
    MatPaginatorModule
],
  templateUrl: './table-card-template.component.html',
  styleUrl: './table-card-template.component.scss',
  providers: [TranslateObjectPipe]
})
export class TableCardTemplateComponent implements OnInit, OnDestroy {
    lang: LANG;
    readonly LANG = LANG;
    private destroy = new Subject<void>();
    value = input<any>();
    pageSizeOptions = [5, 10, 20, 50, 100];
    @Output() onClick: EventEmitter<any> = new EventEmitter();
    @Output() onPageChange: EventEmitter<any> = new EventEmitter();

    constructor(
      private translate: TranslateService,
      private transObj: TranslateObjectPipe,
    ) {
      this.lang = this.translate.currentLang as LANG;
      this.translate.onLangChange.pipe(takeUntil(this.destroy)).subscribe((event: LangChangeEvent) => {
        this.lang = event.lang as LANG;
      });
    }

    ngOnInit(): void {

    }

    formatIndex(index: number): string {
      return String(index + 1).padStart(5, '0');
    }

    getPropertyValue(value: any) {
      const field = value;
      if (typeof field === 'object' && field !== null) {
        if (field.name || field.name_en) {
          return this.transObj.transform(field);

        } else if (field.desc_kh || field.desc_en) {
          return this.transObj.transform(field, this.lang, 'desc_kh', 'desc_en');

        } else if (field.first_name_en || field.first_name || field.first_name || field.last_name_en) {
          let name = field.last_name + ' ' + field.first_name;
          return name;

        } else {
          return field;
        }
      }
      return field;
    }

    async onClickItem(item: any) {
        this.onClick.emit(item);
    }

    async onClickPageChange(event: any) {
        this.onPageChange.emit(event);
    }

    ngOnDestroy(): void {
      this.destroy.next();
      this.destroy.complete();
    }
}
