import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { NavigationService } from '../../../../services/navigation.service';
import { Router, RouterModule } from '@angular/router';
import { MenuItem } from '../../../../types/core/menu-item';
import { NgTemplateOutlet } from '@angular/common';

@Component({
    selector: 'app-quick-panel',
    imports: [
        TranslateModule,
        MatIconModule,
        RouterModule,
        NgTemplateOutlet
    ],
    templateUrl: './quick-panel.component.html',
    styleUrl: './quick-panel.component.scss'
})
export class QuickPanelComponent implements OnInit {
    navMenus: any[] = [];

    constructor(
        private navMenuService: NavigationService,
        private router: Router,
    ) { }

    ngOnInit(): void {
        this.getNavMenu();
    }

    private async getNavMenu() {
        // this.categories = [
        //     {
        //         label: 'Appointment',
        //         icon: 'category-appointment'
        //     },
        //     {
        //         label: 'Patient Visit',
        //         icon: 'category-visit'
        //     },
        //     {
        //         label: 'Patient Medical Record',
        //         icon: 'category-admission'
        //     },
        //     {
        //         label: 'Setup',
        //         icon: 'category-setup'
        //     },
        //     {
        //         label: 'Staff',
        //         icon: 'category-doctor'
        //     },
        //     {
        //         label: 'MIS Report',
        //         icon: 'category-report'
        //     },
        //     {
        //         label: 'Pharmacy',
        //         icon: 'category-phamacy'
        //     },
        //     {
        //         label: 'Sale Order',
        //         icon: 'category-pos'
        //     },
        //     {
        //         label: `Patient's bill`,
        //         icon: 'category-credit1'
        //     },
        //     {
        //         label: 'Feedback Management',
        //         icon: 'category-feedback'
        //     },
        //     {
        //         label: 'Claim Insurance',
        //         icon: 'category-insurance'
        //     },
        //     {
        //         label: 'Attendance',
        //         icon: 'category-attendance'
        //     },
        //     {
        //         label: 'Barcode',
        //         icon: 'category-barcode'
        //     },
        //     {
        //         label: 'Reports',
        //         icon: 'category-report'
        //     },
        //     {
        //         label: 'Setting',
        //         icon: 'category-setting'
        //     },
        // ]

        this.navMenus = this.navMenuService.getMenuItems().filter(menu => menu.root != 'dashboard');
    }

    onMenuClick(menu: MenuItem) {
        this.router.navigate([menu.root]);
    }
}
