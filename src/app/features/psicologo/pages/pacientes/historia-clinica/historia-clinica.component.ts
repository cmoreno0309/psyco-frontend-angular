import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

type TabType = 'info' | 'notas' | 'plan';

@Component({
  selector: 'app-historia-clinica',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div class="animate-fade-in">
      <!-- Back button -->
      <a routerLink="/psicologo/pacientes" class="btn btn-ghost btn-sm mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Volver a pacientes
      </a>

      <!-- Header -->
      <div class="card bg-base-100 shadow-lg mb-6">
        <div class="card-body">
          <div class="flex flex-col md:flex-row md:items-center gap-4">
            <div class="avatar placeholder">
              <div class="bg-gradient-to-br from-primary to-secondary text-white rounded-full w-16">
                <span class="text-2xl">CR</span>
              </div>
            </div>
            
            <div class="flex-1">
              <h1 class="text-2xl font-bold">Carlos Rodríguez</h1>
              <div class="flex flex-wrap gap-4 text-sm text-base-content/60 mt-1">
                <span>🎂 28 años</span>
                <span>📱 +51 987 654 321</span>
                <span>📅 Paciente desde: Hoy</span>
              </div>
            </div>
            
            <button class="btn btn-primary">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              Nueva nota
            </button>
          </div>
          
          <!-- Tabs -->
          <div class="tabs tabs-boxed mt-6 bg-base-200 p-1">
            <button 
              class="tab" 
              [class.tab-active]="activeTab() === 'info'"
              (click)="activeTab.set('info')"
            >
              Información inicial
            </button>
            <button 
              class="tab" 
              [class.tab-active]="activeTab() === 'notas'"
              (click)="activeTab.set('notas')"
            >
              Notas de sesión
            </button>
            <button 
              class="tab" 
              [class.tab-active]="activeTab() === 'plan'"
              (click)="activeTab.set('plan')"
            >
              Plan de tratamiento
            </button>
          </div>
        </div>
      </div>

      <!-- Tab Content -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          
          <!-- Info Tab -->
          @if (activeTab() === 'info') {
            <div>
              <h3 class="font-semibold mb-3">Motivo de consulta</h3>
              <div class="bg-base-200 p-4 rounded-xl mb-6">
                <p>Paciente refiere ansiedad constante desde hace aproximadamente 3 meses, principalmente relacionada con su trabajo. Describe dificultades para conciliar el sueño, preocupación excesiva y síntomas físicos (tensión muscular).</p>
              </div>
              
              <h3 class="font-semibold mb-3">Áreas afectadas</h3>
              <div class="flex flex-wrap gap-2 mb-6">
                <span class="badge badge-primary badge-lg">Trabajo</span>
                <span class="badge badge-primary badge-lg">Sueño</span>
                <span class="badge badge-primary badge-lg">Salud física</span>
              </div>
              
              <h3 class="font-semibold mb-3">Información médica</h3>
              <div class="bg-base-200 p-4 rounded-xl mb-6">
                <p><strong>Atención psicológica previa:</strong> No</p>
                <p><strong>Medicación actual:</strong> Ninguna</p>
              </div>
              
              <div class="alert alert-warning">
                <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span><strong>Primera sesión programada:</strong> Lunes 6 de enero, 09:00 AM</span>
              </div>
            </div>
          }
          
          <!-- Notas Tab -->
          @if (activeTab() === 'notas') {
            <div class="text-center py-12">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-base-content/30 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p class="text-base-content/60">Aún no hay notas de sesión</p>
              <p class="text-sm text-base-content/40 mt-1">Las notas aparecerán después de la primera sesión</p>
            </div>
          }
          
          <!-- Plan Tab -->
          @if (activeTab() === 'plan') {
            <div class="space-y-4">
              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Enfoque terapéutico</span>
                </label>
                <input 
                  type="text" 
                  [(ngModel)]="plan.enfoque"
                  placeholder="Ej: Terapia Cognitivo-Conductual" 
                  class="input input-bordered" 
                />
              </div>
              
              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Objetivos terapéuticos</span>
                </label>
                <textarea 
                  [(ngModel)]="plan.objetivos"
                  placeholder="Define los objetivos para el tratamiento..." 
                  class="textarea textarea-bordered h-32"
                ></textarea>
              </div>
              
              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Técnicas a utilizar</span>
                </label>
                <textarea 
                  [(ngModel)]="plan.tecnicas"
                  placeholder="Lista las técnicas que planeas utilizar..." 
                  class="textarea textarea-bordered h-24"
                ></textarea>
              </div>
              
              <button class="btn btn-primary">Guardar plan</button>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class HistoriaClinicaComponent {
  activeTab = signal<TabType>('info');
  
  plan = {
    enfoque: '',
    objetivos: '',
    tecnicas: ''
  };
}
