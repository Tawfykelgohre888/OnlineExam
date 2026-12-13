import { Routes } from '@angular/router';
import { AuthlayoutComponent } from './layout/authlayout/authlayout.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { mainGuard } from './core/guards/main.guard';
import { DiplomaComponent } from './Feature/Exam/pages/diploma/diploma.component';
export const routes: Routes = [
  {
    path: '',
    component: AuthlayoutComponent,
    // canActivate: [mainGuard],
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        loadComponent: () =>
          import('./Feature/Auth/Pages/login/login.component').then(
            (c) => c.LoginComponent,
          ),
        title: 'login',
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./Feature/Auth/Pages/register/register.component').then(
            (c) => c.RegisterComponent,
          ),
        title: 'register',
      },
      {
        path: 'auth_flow',
        loadComponent: () =>
          import('../app/Feature/Auth/Pages/auth-flow/auth-flow.component').then(
            (c) => c.AuthFlowComponent,
          ),
        title: 'Auth Flow',
      },
      {
        path: 'resetPass',
        loadComponent: () =>
          import('./Feature/Auth/Pages/reset-password/reset-password.component').then(
            (c) => c.ResetPasswordComponent,
          ),
        title: 'Reset Password',
      },
    ],
  },

  {
    path: 'mainLayout',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'diplomas', pathMatch: 'full' },
      {
        path: 'diplomas',
        loadComponent: () =>
          import('./Feature/dashboard/dashboard.component').then(
            (c) => c.DashboardComponent,
          ),
        title: 'diplomas',
      },

      {
        path: 'diploma/:id',
        loadComponent: () =>
          import('./Feature/Exam/pages/diploma/diploma.component').then(
            (m) => m.DiplomaComponent,
          ),
        title: 'diploma',
      },

      {
        path: 'accountSetting',
        loadChildren: () =>
          import('./Feature/Account/Route/account.route').then((m) => m.routes),
      },
    ],
  },
];
