import { CanDeactivateFn } from '@angular/router';

export interface DirtyAware { isDirty: () => boolean; }

export const dirtyExitGuard: CanDeactivateFn<DirtyAware> = (cmp, cr, cs, ns) => {
  console.log('[Guard] canDeactivate on Compose, dirty?', cmp?.isDirty());
  return cmp?.isDirty() ? confirm('Discard your changes?') : true;
};
