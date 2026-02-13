import { Routes } from '@angular/router';

export const PSICOLOGO_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/psicologo-layout/psicologo-layout.component')
      .then(m => m.PsicologoLayoutComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component')
          .then(m => m.DashboardPsicologoComponent)
      },
      {
        path: 'citas',
        loadComponent: () => import('./pages/citas/citas.component')
          .then(m => m.CitasComponent)
      },
      {
        path: 'pacientes',
        loadComponent: () => import('./pages/pacientes/pacientes.component')
          .then(m => m.PacientesComponent)
      },
      {
        path: 'pacientes/:id',
        loadComponent: () => import('./pages/pacientes/historia-clinica/historia-clinica.component')
          .then(m => m.HistoriaClinicaComponent)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./pages/perfil/perfil.component')
          .then(m => m.PerfilComponent)
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  }
];
