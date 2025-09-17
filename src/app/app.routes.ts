import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'ion-item',
    loadComponent: () =>
      import('./ion-item/ion-item.page').then((m) => m.IonItemPage),
  },
  {
    path: 'ion-card',
    loadComponent: () =>
      import('./ion-card/ion-card.page').then((m) => m.IonCardPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
