import { Routes } from '@angular/router';
import { MainNavigationLayoutComponent } from './components/main-navigation-layout/main-navigation-layout.component';

export const routes: Routes = [
    {
        path: '',
        component: MainNavigationLayoutComponent,
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full',
            },
            {
                path: 'dashboard',
                data: { breadcrumb: 'main_menu.dashboard.title' },
                loadChildren: () =>
                    import('./routes/dashboard/dashboard.routes').then(
                        (c) => c.dashboard_routes
                    ),
            },
        ],
    },
    {
        path: 'login',
        loadComponent: () =>
            import('./routes/login/login.component').then(
                (c) => c.LoginComponent
            ),
    },
];
