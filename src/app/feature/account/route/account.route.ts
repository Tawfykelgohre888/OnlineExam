import { Routes } from '@angular/router';
import { AccountLayoutComponent } from '../components/account-layout/account-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: AccountLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'accountSetting',
        pathMatch: 'full',
      },
      {
        path: 'accountSetting',
        loadComponent: () =>
          import('../components/account-setting/account-setting.component').then(
            (c) => c.AccountSettingComponent,
          ),
      },
      {
        path: 'changePassword',
        loadComponent: () =>
          import('../components/change-password/change-password.component').then(
            (c) => c.ChangePasswordComponent,
          ),
      },
    ],
  },
];
