import { Routes } from '@angular/router';
import { AppLayoutComponent } from 'design-system';
import { authGuard, loginPageGuard } from './core/auth/auth.guards';
import { ContactosPageComponent } from './pages/contactos/contactos.component';
import { IntegracionesPageComponent } from './pages/integraciones/integraciones.component';
import { LoginPageComponent } from './pages/login/login.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'app/contactos' },
  {
    path: 'login',
    component: LoginPageComponent,
    canActivate: [loginPageGuard],
    title: 'Iniciar sesión',
  },
  {
    path: 'app',
    component: AppLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'contactos' },
      {
        path: 'contactos',
        component: ContactosPageComponent,
        title: 'Contactos',
      },
      {
        path: 'integraciones',
        component: IntegracionesPageComponent,
        title: 'Integraciones',
      },
    ],
  },
  { path: '**', redirectTo: 'app/contactos' },
];
