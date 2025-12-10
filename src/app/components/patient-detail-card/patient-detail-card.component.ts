import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AgePipe } from '../../pipes/age.pipe';
import { FullNamePipe } from '../../pipes/full-name.pipe';
import { SafePipe } from '../../pipes/safe.pipe';
import { StaticFilePipe } from '../../pipes/static-file.pipe';
import { TranslateObjectPipe } from '../../pipes/translate-object.pipe';

@Component({
    selector: 'app-patient-detail-card',
    templateUrl: './patient-detail-card.component.html',
    styleUrl: './patient-detail-card.component.scss',
    imports: [
        MatCardModule,
        TranslateModule,
        MatDividerModule,
        FullNamePipe,
        DatePipe,
        AgePipe,
        TranslateObjectPipe,
        StaticFilePipe,
        TitleCasePipe,
        MatIconModule
    ],
    providers: [SafePipe],
})
export class PatientDetailCardComponent {
    readonly translate = inject(TranslateService);

    data = input<any>();
}
