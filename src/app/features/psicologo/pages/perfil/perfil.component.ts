import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="animate-fade-in">
      <div class="mb-8">
        <h1 class="text-2xl font-bold">Mi Perfil Profesional</h1>
        <p class="text-base-content/60">Información visible para los pacientes</p>
      </div>

      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-control">
              <label class="label"><span class="label-text font-medium">Nombre completo</span></label>
              <input type="text" [(ngModel)]="perfil.nombre" class="input input-bordered" />
            </div>
            <div class="form-control">
              <label class="label"><span class="label-text font-medium">Universidad</span></label>
              <input type="text" [(ngModel)]="perfil.universidad" class="input input-bordered" />
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div class="form-control">
              <label class="label"><span class="label-text font-medium">Semestre</span></label>
              <input type="text" [(ngModel)]="perfil.semestre" class="input input-bordered" />
            </div>
            <div class="form-control">
              <label class="label"><span class="label-text font-medium">Especialidad</span></label>
              <input type="text" [(ngModel)]="perfil.especialidad" class="input input-bordered" />
            </div>
          </div>
          
          <div class="form-control mt-4">
            <label class="label"><span class="label-text font-medium">Sobre mí</span></label>
            <textarea 
              [(ngModel)]="perfil.descripcion" 
              class="textarea textarea-bordered h-32"
              placeholder="Describe tu enfoque y experiencia..."
            ></textarea>
            <label class="label">
              <span class="label-text-alt text-base-content/60">Esta descripción será visible para los pacientes</span>
            </label>
          </div>
          
          <div class="form-control mt-4">
            <label class="label"><span class="label-text font-medium">Áreas de especialización</span></label>
            <input 
              type="text" 
              [(ngModel)]="perfil.areas" 
              class="input input-bordered"
              placeholder="Ej: Ansiedad, TCC, Estrés laboral, Mindfulness"
            />
            <label class="label">
              <span class="label-text-alt text-base-content/60">Separa las áreas con comas</span>
            </label>
          </div>
          
          <div class="divider">Disponibilidad</div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-control">
              <label class="label"><span class="label-text font-medium">Días disponibles</span></label>
              <div class="flex flex-wrap gap-2">
                @for (dia of dias; track dia) {
                  <label class="cursor-pointer">
                    <input type="checkbox" [checked]="perfil.diasDisponibles.includes(dia)" class="checkbox checkbox-primary checkbox-sm" />
                    <span class="ml-1">{{ dia }}</span>
                  </label>
                }
              </div>
            </div>
            <div>
              <div class="form-control">
                <label class="label"><span class="label-text font-medium">Horario</span></label>
                <div class="flex gap-2 items-center">
                  <input type="time" [(ngModel)]="perfil.horaInicio" class="input input-bordered input-sm w-28" />
                  <span>a</span>
                  <input type="time" [(ngModel)]="perfil.horaFin" class="input input-bordered input-sm w-28" />
                </div>
              </div>
            </div>
          </div>
          
          <div class="flex justify-end mt-6">
            <button class="btn btn-primary" (click)="guardar()">
              Guardar cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PerfilComponent {
  dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  
  perfil = {
    nombre: 'Ana María Rojas',
    universidad: 'Universidad Antonio Ruiz de Montoya',
    semestre: '9º semestre',
    especialidad: 'Psicología Clínica',
    descripcion: 'Estudiante de psicología con enfoque en terapia cognitivo-conductual. Me especializo en el tratamiento de ansiedad y estrés. Mi objetivo es crear un espacio seguro y empático para el crecimiento personal.',
    areas: 'Ansiedad, TCC, Estrés laboral, Mindfulness',
    diasDisponibles: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'],
    horaInicio: '09:00',
    horaFin: '17:00'
  };

  guardar(): void {
    // Simular guardado
    alert('Perfil actualizado correctamente');
  }
}
