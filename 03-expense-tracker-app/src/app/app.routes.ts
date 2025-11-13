import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        loadComponent:()=>import('./tabs/tabs.page').then(m=>m.TabsPage),
        children:[
            {
                path:'',
                redirectTo:'dashboard',
                pathMatch:'full'
            },
            {
                path:'dashboard',
                loadComponent:()=>import('./pages/dashboard/dashboard.page').then(m=>m.DashboardPage)
            },
             {
                path:'expenses',
                loadComponent:()=>import('./pages/expenses/expenses.page').then(m=>m.ExpensesPage)
            },
            {
                path:'categories',
                loadComponent:()=>import('./pages/categories/categories.page').then(m=>m.CategoriesPage)
            },
            {
                path:'settings',
                loadComponent:()=>import('./pages/settings/settings.page').then(m=>m.SettingsPage)
            }
        ]
    },
    {
            path:'**',
            redirectTo:'dashboard'
    }
    
];
