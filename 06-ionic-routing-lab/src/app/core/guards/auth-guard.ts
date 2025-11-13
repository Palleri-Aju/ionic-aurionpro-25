import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (_route, state) => {
  const token = localStorage.getItem('demo_token');
  if (token) return true;

  const r = inject(Router);
  r.navigate(['/login'], { queryParams: { redirect: state.url } });
  return false;
};
