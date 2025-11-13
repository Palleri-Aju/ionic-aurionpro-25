import { Routes } from '@angular/router';
import { canActivateAuthGuard } from './core/guard/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () =>
      import('./pages/auth/auth.page').then(m => m.AuthPage),
  },
  {
    path: 'contacts',
    loadComponent: () =>
      import('./pages/contacts/contacts.page').then(m => m.ContactsPage),
    canActivate: [canActivateAuthGuard],
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'contacts',
  },
  {
    path: '**',
    redirectTo: 'contacts',
  },
];
