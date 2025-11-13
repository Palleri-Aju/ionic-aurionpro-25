import { Routes } from '@angular/router';

export const routes: Routes =  [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Basic stack
  { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'list', loadComponent: () => import('./pages/list/list.page').then(m => m.ListPage) },
  { path: 'details/:id', loadComponent: () => import('./pages/details/details.page').then(m => m.DetailsPage) },

  // Dirty exit demo
  { path: 'compose', loadComponent: () => import('./pages/compose/compose.page').then(m => m.ComposePage),
    canDeactivate: [() => import('./core/guards/dirty-exit-guard').then(m => m.dirtyExitGuard)] },

  // Tabs shell (each tab keeps its own stack)
  { path: 'tabs', loadComponent: () => import('./pages/tabs/tabs.page').then(m => m.TabsPage),
    children: [
      { path: 'tab1', loadComponent: () => import('./pages/tabs/tab1/tab1.page').then(m => m.Tab1Page) },
      { path: 'tab2', loadComponent: () => import('./pages/tabs/tab2/tab2.page').then(m => m.Tab2Page) },
      { path: '', redirectTo: 'tab1', pathMatch: 'full' },
    ]
  },

  // Side menu shell (own stack)
  { path: 'menu', loadComponent: () => import('./pages/shell/shell.page').then(m => m.ShellPage),
    children: [
      { path: 'settings', loadComponent: () => import('./pages/settings/settings.page').then(m => m.SettingsPage) },
      { path: 'list', loadComponent: () => import('./pages/list/list.page').then(m => m.ListPage) },
      { path: 'details/:id', loadComponent: () => import('./pages/details/details.page').then(m => m.DetailsPage) },
      { path: '', redirectTo: 'settings', pathMatch: 'full' },
    ]
  },

  // Auth demo
  { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
  { path: 'protected', loadComponent: () => import('./pages/protected/protected.page').then(m => m.ProtectedPage),
    canActivate: [() => import('./core/guards/auth-guard').then(m => m.authGuard)] },

  { path: '**', redirectTo: 'home' },
];
