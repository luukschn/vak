import { Routes } from '@angular/router';
import { IndexPageComponent } from './pages/index-page/index-page.component';
import { DestinationPageComponent } from './pages/destination-page/destination-page.component';

export const routes: Routes = [
  { path: '', component: IndexPageComponent, title: 'Overland Atlas — Geen vluchten, geen veerboten' },
  { path: ':slug', component: DestinationPageComponent },
  { path: '**', redirectTo: '' },
];
