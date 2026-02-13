import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Paciente {
  id: string;
  nombre: string;
  iniciales: string;
  proximaCita: string;
  sesionesCompletadas: number;
  sesionesRestantes: number;
  esNuevo: boolean;
}

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="animate-fade-in">
      <div class="mb-8">
        <h1 class="text-2xl font-bold">Mis Pacientes</h1>
        <p class="text-base-content/60">{{ pacientes().length }} pacientes activos</p>
      </div>

      <!-- Search -->
      <div class="form-control mb-6">
        <div class="relative">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" placeholder="Buscar paciente..." class="input input-bordered w-full pl-10" />
        </div>
      </div>

      <!-- Lista de pacientes -->
      <div class="space-y-3">
        @for (paciente of pacientes(); track paciente.id) {
          <a 
            [routerLink]="['/psicologo/pacientes', paciente.id]"
            class="flex items-center gap-4 p-4 bg-base-100 rounded-xl shadow hover:shadow-lg transition-all cursor-pointer"
          >
            <div class="avatar placeholder">
              <div class="bg-gradient-to-br from-primary to-secondary text-white rounded-full w-12">
                <span>{{ paciente.iniciales }}</span>
              </div>
            </div>
            
            <div class="flex-1">
              <div class="flex items-center gap-2">
                <h3 class="font-semibold">{{ paciente.nombre }}</h3>
                @if (paciente.esNuevo) {
                  <span class="badge badge-accent badge-sm">Nuevo</span>
                }
              </div>
              <p class="text-sm text-base-content/60">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ paciente.proximaCita }}
              </p>
            </div>
            
            <div class="flex gap-6 text-center">
              <div>
                <div class="text-xl font-bold text-primary">{{ paciente.sesionesCompletadas }}</div>
                <div class="text-xs text-base-content/60">Sesiones</div>
              </div>
              <div>
                <div class="text-xl font-bold text-success">{{ paciente.sesionesRestantes }}</div>
                <div class="text-xs text-base-content/60">Restantes</div>
              </div>
            </div>
            
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-base-content/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        }
      </div>
    </div>
  `
})
export class PacientesComponent {
  pacientes = signal<Paciente[]>([
    {
      id: '1',
      nombre: 'Carlos Rodríguez',
      iniciales: 'CR',
      proximaCita: 'Lun 6, 09:00',
      sesionesCompletadas: 0,
      sesionesRestantes: 8,
      esNuevo: true
    },
    {
      id: '2',
      nombre: 'María López',
      iniciales: 'ML',
      proximaCita: 'Lun 6, 11:00',
      sesionesCompletadas: 3,
      sesionesRestantes: 5,
      esNuevo: false
    },
    {
      id: '3',
      nombre: 'Pedro Sánchez',
      iniciales: 'PS',
      proximaCita: 'Mar 7, 10:00',
      sesionesCompletadas: 5,
      sesionesRestantes: 3,
      esNuevo: false
    }
  ]);
}
