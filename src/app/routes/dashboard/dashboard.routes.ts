import { Routes } from '@angular/router';
import { canDeactivateGuard } from '../../guards/can-deactivate.guard';

export const dashboard_routes: Routes = [
    {path: '', redirectTo: 'quick-panel', pathMatch: 'full'},
    {
        path: 'quick-panel',
        data: {breadcrumb: 'main_menu.dashboard.quick_panel'},
        loadComponent: () => import('./routes/quick-panel/quick-panel.component').then(c => c.QuickPanelComponent)
    },
    // {
    //     path: 'administration',
    //     data: {breadcrumb: 'Administration'},
    //     loadComponent: () => import('./routes/administrator/administrator.component').then(c => c.AdministratorComponent)
    // },
    // {
    //     path: 'overview',
    //     data: {breadcrumb: 'Overview'},
    //     canDeactivate: [canDeactivateGuard],
    //     loadComponent: () => import('./routes/overview/overview.component').then(c => c.OverviewComponent)
    // }
];
