import { inject, Injectable } from '@angular/core';
import { PERMISSION_GROUP } from '../helper/permission';
import { MenuItem } from '../types/core/menu-item';
import { RoleCheckerService } from './role-checker.service';

@Injectable({
    providedIn: 'root',
})
export class NavigationService {
    private readonly roleCheckerService = inject(RoleCheckerService);

    private readonly permissionConstant = PERMISSION_GROUP;

    constructor() {}

    getMenuItems(): MenuItem[] {
        return [
            {
                name: 'main_menu.dashboard.title',
                icon: 'menu-dashboard',
                root: 'dashboard',
                expanded: false,
                children: [
                    {
                        name: 'main_menu.dashboard.quick_panel',
                        path: 'dashboard/quick-panel',
                    },
                ],
            },
            {
                name: 'main_menu.appointment.title',
                icon: 'menu-appointment',
                root: 'appointment',
                expanded: false,
            },
            {
                name: 'main_menu.receptionist.title',
                icon: 'menu-receptionist',
                root: 'receptionist',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.patientVisit.read,
                    this.permissionConstant.patientVisit.write,
                ]),
            },
            {
                name: 'main_menu.consultation.title',
                icon: 'menu-patient-visit',
                root: 'consultation',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.patientAssessment.read,
                ]),
            },
            {
                name: 'main_menu.in_patient.title',
                icon: 'menu-in-patient',
                root: 'in-patient',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.patientAdmission.read,
                ]),
            },
            {
                name: 'main_menu.pathology.title',
                icon: 'menu-pathology',
                root: 'pathology',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.patientPathology.read,
                ]),
            },
            {
                name: 'main_menu.radiology.title',
                icon: 'menu-radiology',
                root: 'radiology',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.patientRadiology.read,
                ]),
            },
            {
                name: 'main_menu.billing_order.title',
                icon: 'menu-patient-billing',
                root: 'billing-order',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.patientBilling.read,
                ]),
            },
            {
                name: 'main_menu.pharmacy.title',
                icon: 'pharmacy',
                root: 'pharmacy',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.pharmacy.read,
                ]),
            },
            {
                name: 'main_menu.patient_record.title',
                icon: 'menu-patient-medical-record',
                root: 'patient-record',
                path: 'patient-record/patient-list',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.patientProfile.read,
                ]),
                // children: [
                //     {
                //         name: 'patient_list',
                //         path: 'patient-record/patient-list',
                //     },
                // ],
            },
            {
                name: 'main_menu.human_resources.title',
                path: 'human-resources/staff-list',
                icon: 'menu-human-resources',
                root: 'human-resources',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.userAccount.read,
                ]),
            },
            {
                name: 'main_menu.nssf_claim.title',
                icon: 'menu-nssf-claim',
                root: 'nssf-claim',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.nssfClaim.read,
                ]),
            },
            {
                name: 'main_menu.report.title',
                icon: 'report',
                root: 'report',
                expanded: false,
                permission: true,
            },
            {
                name: 'main_menu.setting.title',
                path: 'setting',
                icon: 'menu-setting',
                root: 'setting',
                expanded: false,
                permission: this.permission([
                    this.permissionConstant.hospitalProfile.read,
                    this.permissionConstant.department.read,
                    this.permissionConstant.role.read,
                    this.permissionConstant.hospitalService.read,
                    this.permissionConstant.pathologyConfig.read,
                    this.permissionConstant.radioConfig.read,
                    this.permissionConstant.hospitalBuilding.read,
                ]),
            },
        ] as MenuItem[];
    }

    permission(arr: string[]): boolean {
        const perms: Set<string> = new Set(
            this.roleCheckerService.GetPermissions() || []
        );

        if (perms.size === 0) {
            return false;
        }

        return arr.some((permission) => perms.has(permission));
    }
}
