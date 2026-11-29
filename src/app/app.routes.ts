import {Routes} from '@angular/router';
import {HomeComponent} from './home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'password-generator',
    loadComponent: () => import('./password-generator/pass-view/pass-view.component').then(m => m.PassViewComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
