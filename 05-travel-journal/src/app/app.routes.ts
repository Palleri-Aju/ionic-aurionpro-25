import { Routes } from '@angular/router';
import { TravelJournalPage } from './pages/travel-journal/travel-journal.page';

export const routes: Routes = [
  { path: '', redirectTo: 'journal', pathMatch: 'full' },
  { path: 'journal', component: TravelJournalPage },
];
