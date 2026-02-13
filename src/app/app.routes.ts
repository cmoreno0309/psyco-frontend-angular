import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  // Landing & Public
  {
    path: '',
    loadComponent: () => import('./features/landing/pages/home/home.component')
      .then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login/login.component')
      .then(m => m.LoginComponent)
  },

  // Screening (público)
  {
    path: 'comenzar',
    loadChildren: () => import('./features/paciente/paciente.routes')
      .then(m => m.SCREENING_ROUTES)
  },

  // Paciente (protegido)
  {
    path: 'paciente',
    canActivate: [authGuard, roleGuard],
    data: { role: 'paciente' },
    loadChildren: () => import('./features/paciente/paciente.routes')
      .then(m => m.PACIENTE_ROUTES)
  },

  // Psicólogo (protegido)
  {
    path: 'psicologo',
    canActivate: [authGuard, roleGuard],
    data: { role: 'psicologo' },
    loadChildren: () => import('./features/psicologo/psicologo.routes')
      .then(m => m.PSICOLOGO_ROUTES)
  },

  // Redirect & 404
  {
    path: '**',
    redirectTo: ''
  }
];
