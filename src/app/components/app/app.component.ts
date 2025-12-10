import { Component } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { UtilService } from '../../services/util.service';
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { LoadingService } from '../../services/loading.service';
import { delay } from 'rxjs';


@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss',
    imports: [
        RouterOutlet,
        NgxSpinnerModule
    ],
})
export class AppComponent {
    title = 'nssf-hos-fo';

    constructor(
        private util: UtilService,
        private matIconRegistry: MatIconRegistry,
        private domSanitizer: DomSanitizer,
        private loadingService: LoadingService,
        private spinnerService: NgxSpinnerService,
    ) {}

    ngOnInit() {
        this.util.initializeTranslate();
        this.initGlobalIcons();
        this.initMenuIcons();
        this.initCategoryIcons();
        this.initConfirmDialogIcons();

        this.loadingService.isLoading$.pipe(delay(0)).subscribe(response => {
            if (response) {
              this.spinnerService.show("loading");
            } else {
              this.spinnerService.hide("loading");
            }
          });
    }

    initGlobalIcons() {
        this.util.initGlobalIcons({
            path: 'icons/',
            ext: '.svg',
            icons: [
                'date-picker',
                'select-picker',
                'dashboard',
                'heart-rate',
                'user',
                'note',
                'menu',
                'lab',
                'verified',
                'security',
                'permission',
                'call-history',
                'button-submit',
                'search',
                'choose',
                'clear_input',
                'check-circle',
                'upcoming-icon',
                'calendar-icon',
                'appointment-icon',
                'acknowledge',
                'close',
                'symptom',
                'comment',
                'diagnosis',
                'prescription',
                'investigation',
                'consultant',
                'forward',
                'delay',
                'save',
                'save-and-create',
                'allergy',
                'immune',
                'edit',
                'sidebar-toggle',
                'confirm-checkout',
                'clear',
                'upload',
                'finger_scan',
                'billing',
                'print',
                'export',
                'inject',
                'document',
                'leave',
                'acc_log',
                'payroll',
                'attendance',
                'back',
                'calendar',
                'delete',
                'empty-list',
                'total_appointment',
                'pending',
                'total_patient',
                'annual_leave',
                'vector',
                'mark-completed',
                'default-upload-profile',
                'capture',
                'question',
                'button-update',
                'view',
                'more',
                'table-edit',
                'barcode',
                'file-clear',
                'pdf',
                'key-arrow-down',
                'admission',
                'cancel'
            ],
            icons_set: [
                'svg-icon-set'
            ]
        });
    }

    initMenuIcons() {
        this.util.initGlobalIcons({
            path: 'icons/menu/',
            ext: '.svg',
            icons: [
                'menu-dashboard',
                'menu-appointment',
                'menu-patient-visit',
                'menu-lab-investigation',
                'menu-patient-billing',
                'menu-resize-sidebar',
                'menu-patient-medical-record',
                'menu-human-resources',
                'menu-receptionist',
                'menu-setting',
                'menu-queue',
                'menu-pathology',
                'menu-radiology',
                'menu-in-patient',
                'menu-nssf-claim'
            ],
        });
    }

    initCategoryIcons() {
        this.util.initGlobalIcons({
            path: 'icons/category/',
            ext: '.svg',
            icons: [
                'category-admission',
                'category-appointment',
                'category-attendance',
                'category-barcode',
                'category-credit1',
                'category-doctor',
                'category-feedback',
                'category-insurance',
                'category-phamacy',
                'category-pos',
                'category-report',
                'category-setting',
                'category-setup',
                'category-visit',
            ],
        });
    }

    initConfirmDialogIcons() {
        this.util.initGlobalIcons({
            path: 'icons/confirm-dialog/',
            ext: '.svg',
            icons: ['question'],
        });
    }
}
