
import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Cart } from './pages/cart/cart';
import { Menu } from './pages/menu/menu';
import { Profile } from './pages/profile/profile';
import { Layout } from './pages/profile/layout/layout';
import { ScannTable } from './pages/scann-table/scann-table';

export const routes: Routes = [

  {
    path: '',
    component: Dashboard
  },

  {
    path: 'dashboard',
    component: Dashboard
  },

  {
    path: 'menu',
    component: Menu
  },

  {
    path: 'cart',
    component: Cart
  },

  {
    path: 'profile',
    component: Layout,
    children: [
      {
        path: '',
        component: Profile
      }
    ]
  },

  {
    path: 'scan-table',
    component: ScannTable
  },

  {
    path: '**',
    redirectTo: ''
  }

];
