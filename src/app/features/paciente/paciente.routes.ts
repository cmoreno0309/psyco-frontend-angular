import { Routes } from '@angular/router';

// Rutas públicas - Screening
export const SCREENING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/screening/screening.component')
      .then(m => m.ScreeningComponent)
  },
  {
    path: 'resultados',
    loadComponent: () => import('./pages/resultados/resultados.component')
      .then(m => m.ResultadosComponent)
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro.component')
      .then(m => m.RegistroComponent)
  }
];

// Rutas protegidas - Dashboard paciente
export const PACIENTE_ROUTES: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  }
];
