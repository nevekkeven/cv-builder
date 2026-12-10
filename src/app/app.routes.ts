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
        loadComponent: () => import('./features/company/pages/company-list-page/company-list-page').then(m => m.CompanyListPage)
    },
    {
        path: 'contact',
        loadComponent: () => import('./features/contact/pages/contact-page/contact-page').then(m => m.ContactPage)
    },
    {
        path: 'summary',
        loadComponent: () => import('./features/summary/pages/summary-page/summary-page').then(m => m.SummaryPage)
    },
    {
        path: 'link',
        loadComponent: () => import('./features/link/pages/link-page/link-page').then(m => m.LinkPage)
    },
    {
        path: 'job',
        loadComponent: () => import('./features/job/pages/job-list-page/job-list-page').then(m => m.JobListPage)
    },
    {
        path: 'cv',
        loadComponent: () => import('./features/cv/pages/cv-list-page/cv-list-page').then(m => m.CvListPage)
    },
    {
        path: 'certificates-and-permits',
        loadComponent: () => import('./features/certificates-and-permits/pages/certificates-and-permits-page/certificates-and-permits-page')
            .then(m => m.CertificatesAndPermitsPage)
    },
    {
        path: 'distinction',
        loadComponent: () => import('./features/distinction/pages/distinction-page/distinction-page')
            .then(m => m.DistinctionPage)
    },
    {
        path: 'education',
        loadComponent: () => import('./features/education/pages/education-page/education-page')
            .then(m => m.EducationPage)
    }
];
