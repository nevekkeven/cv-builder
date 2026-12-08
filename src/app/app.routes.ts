import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    { path: 'home', loadComponent: () => import('./features/home/pages/home-page/home-page').then(m => m.HomePage) },
    {
        path: 'company',
        loadComponent: () => import('./features/company/pages/company-edit-page/company-edit-page').then(m => m.CompanyEditPage)
    }
];
