import { Routes } from '@angular/router';
import { ShellComponent } from './core/layout/shell/shell.component';
import { DashBoardComponent } from './shared/components/dashboard/dashboard.component';
import { ReportsComponent } from './shared/components/reports/reports.component';

export const routes: Routes = [
    { 
        path: 'app', 
        component: ShellComponent,
        children: [
            { path: 'dashboard', component: DashBoardComponent },
            { path: 'reports', component: ReportsComponent },
            { path: 'users', loadChildren: () => import('./features/users/user.routes').then(m => m.USERS_ROUTES) },
        ]
    },
    
    { path: '', loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES) }
];