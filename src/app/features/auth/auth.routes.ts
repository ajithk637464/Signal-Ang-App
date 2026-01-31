import { Routes } from "@angular/router";

export const AUTH_ROUTES: Routes = [
    {
        path: '',
        children: [
            { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
            { path: 'signin', loadComponent: () => import('./pages/signin/signin.page').then(m => m.SignInPage) },
            { path: '', redirectTo: 'login', pathMatch: 'full' }
        ]
    }
];