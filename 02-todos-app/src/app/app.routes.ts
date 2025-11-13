import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'home',
        loadComponent:()=>import('./pages/home/home.page').then(m=>m.HomePage)
    },
    {
        path:'form',
        loadComponent:()=>import('./pages/todo-form/todo-form.page').then(m=>m.TodoFormPage)
    },
    {
        path:'form/:id',
        loadComponent:()=>import('./pages/todo-form/todo-form.page').then(m=>m.TodoFormPage)
    },
    {
        path:'**',
        redirectTo:'home'
    }
];
