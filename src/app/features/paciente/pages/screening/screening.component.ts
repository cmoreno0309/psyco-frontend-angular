import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';

type ScreeningStep = 'edad' | 'situacion' | 'seguridad' | 'menor' | 'tutor' | 'crisis';

interface SituacionOption {
  value: string;
  label: string;
  emoji: string;
  checked: boolean;
}

@Component({
  selector: 'app-screening',
  standalone: true,
  imports: [RouterLink, FormsModule, NavbarComponent],
  template: `
    <app-navbar />
    
    <main class="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-base-200">
      <div class="card w-full max-w-xl bg-base-100 shadow-xl animate-slide-up">
        <div class="card-body">
          
          <!-- Progress Bar -->
          @if (!['menor', 'crisis'].includes(currentStep())) {
            <div class="mb-6">
              <progress 
                class="progress progress-primary w-full" 
                [value]="progressValue()" 
                max="100"
              ></progress>
              <p class="text-center text-sm text-base-content/60 mt-2">
                Pregunta {{ stepNumber() }} de 3
              </p>
            </div>
          }

          <!-- STEP: EDAD -->
          @if (currentStep() === 'edad') {
            <div class="text-center mb-6">
              <h2 class="text-2xl font-bold mb-2">Veamos si este servicio es adecuado para ti</h2>
              <p class="text-base-content/60">Solo 3 preguntas (1 minuto)</p>
            </div>

            <div class="form-control">
              <label class="label">
                <span class="label-text font-semibold text-lg">¿Qué edad tienes?</span>
              </label>
              <div class="space-y-3">
                @for (option of edadOptions; track option.value) {
                  <label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-primary hover:bg-primary/5"
                    [class.border-primary]="selectedEdad() === option.value"
                    [class.bg-primary/5]="selectedEdad() === option.value"
                  >
                    <input 
                      type="radio" 
                      name="edad" 
                      [value]="option.value"
                      (change)="selectedEdad.set(option.value)"
                      class="radio radio-primary" 
                    />
                    <span>{{ option.label }}</span>
                  </label>
                }
              </div>
            </div>

            <div class="flex gap-4 mt-8">
              <a routerLink="/" class="btn btn-ghost">← Volver</a>
              <button 
                class="btn btn-primary flex-1"
                [disabled]="!selectedEdad()"
                (click)="nextFromEdad()"
              >
                Siguiente →
              </button>
            </div>
          }

          <!-- STEP: MENOR DE 12 (derivación) -->
          @if (currentStep() === 'menor') {
            <div class="alert alert-warning mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <h3 class="font-bold">Este servicio está diseñado para mayores de 12 años</h3>
                <p class="text-sm">La atención para niños menores requiere un enfoque especializado.</p>
              </div>
            </div>

            <h3 class="font-semibold mb-4">Te recomendamos estos recursos:</h3>
            
            <div class="space-y-3">
              <div class="bg-base-200 p-4 rounded-xl">
                <h4 class="font-semibold flex items-center gap-2">
                  <span class="text-primary">🏥</span> Centros de Salud Mental Comunitarios
                </h4>
                <p class="text-sm text-base-content/60 mt-1">Atención especializada para niños - MINSA</p>
              </div>
              <div class="bg-base-200 p-4 rounded-xl">
                <h4 class="font-semibold flex items-center gap-2">
                  <span class="text-primary">📞</span> Línea 113 - Salud Mental
                </h4>
                <p class="text-sm text-base-content/60 mt-1">Orientación gratuita 24/7</p>
              </div>
            </div>

            <a routerLink="/" class="btn btn-outline w-full mt-6">Volver al inicio</a>
          }

          <!-- STEP: TUTOR (12-17 años) -->
          @if (currentStep() === 'tutor') {
            <div class="alert alert-info mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div>
                <h3 class="font-bold">Requiere autorización de un adulto</h3>
                <p class="text-sm">Para personas entre 12 y 17 años necesitamos el consentimiento de un tutor.</p>
              </div>
            </div>

            <p class="mb-4">¿Tienes la autorización de tu padre, madre o tutor?</p>

            <div class="space-y-3">
              <label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-primary"
                [class.border-primary]="tieneConsentimiento() === true"
              >
                <input 
                  type="radio" 
                  name="consentimiento" 
                  [value]="true"
                  (change)="tieneConsentimiento.set(true)"
                  class="radio radio-primary" 
                />
                <span>Sí, tengo autorización</span>
              </label>
              <label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-primary"
                [class.border-primary]="tieneConsentimiento() === false"
              >
                <input 
                  type="radio" 
                  name="consentimiento" 
                  [value]="false"
                  (change)="tieneConsentimiento.set(false)"
                  class="radio radio-primary" 
                />
                <span>No, necesito consultarlo</span>
              </label>
            </div>

            <p class="text-sm text-base-content/60 mt-4">
              <span class="text-info">ℹ</span> Durante el registro, te pediremos los datos de contacto de tu tutor.
            </p>

            <div class="flex gap-4 mt-6">
              <button class="btn btn-ghost" (click)="currentStep.set('edad')">← Atrás</button>
              <button 
                class="btn btn-primary flex-1"
                [disabled]="tieneConsentimiento() === null"
                (click)="nextFromTutor()"
              >
                Continuar →
              </button>
            </div>
          }

          <!-- STEP: SITUACIÓN -->
          @if (currentStep() === 'situacion') {
            <h2 class="text-2xl font-bold text-center mb-2">¿Cuál describe mejor tu situación actual?</h2>
            <p class="text-center text-base-content/60 mb-6">Puedes seleccionar más de una</p>

            <div class="space-y-3">
              @for (option of situacionOptions; track option.value) {
                <label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-primary"
                  [class.border-primary]="option.checked"
                  [class.bg-primary/5]="option.checked"
                >
                  <input 
                    type="checkbox" 
                    [(ngModel)]="option.checked"
                    class="checkbox checkbox-primary" 
                  />
                  <span>{{ option.emoji }} {{ option.label }}</span>
                </label>
              }
            </div>

            <div class="flex gap-4 mt-8">
              <button class="btn btn-ghost" (click)="goBack()">← Atrás</button>
              <button 
                class="btn btn-primary flex-1"
                [disabled]="!hasSituacionSelected()"
                (click)="currentStep.set('seguridad')"
              >
                Siguiente →
              </button>
            </div>
          }

          <!-- STEP: SEGURIDAD -->
          @if (currentStep() === 'seguridad') {
            <div class="alert alert-info mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span class="font-medium">Esta pregunta es importante para tu seguridad</span>
            </div>

            <h2 class="text-xl font-bold mb-6">
              ¿Has tenido pensamientos de hacerte daño o quitarte la vida recientemente?
            </h2>

            <div class="space-y-3">
              <label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-primary"
                [class.border-primary]="seguridadResponse() === 'si'"
              >
                <input 
                  type="radio" 
                  name="seguridad" 
                  value="si"
                  (change)="seguridadResponse.set('si')"
                  class="radio radio-primary" 
                />
                <span>Sí</span>
              </label>
              <label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-primary"
                [class.border-primary]="seguridadResponse() === 'no'"
              >
                <input 
                  type="radio" 
                  name="seguridad" 
                  value="no"
                  (change)="seguridadResponse.set('no')"
                  class="radio radio-primary" 
                />
                <span>No</span>
              </label>
            </div>

            <div class="flex gap-4 mt-8">
              <button class="btn btn-ghost" (click)="currentStep.set('situacion')">← Atrás</button>
              <button 
                class="btn btn-primary flex-1"
                [disabled]="!seguridadResponse()"
                (click)="nextFromSeguridad()"
              >
                Continuar
              </button>
            </div>
          }

          <!-- STEP: CRISIS (derivación) -->
          @if (currentStep() === 'crisis') {
            <div class="alert alert-error mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <div>
                <h3 class="font-bold">Necesitas atención de emergencia</h3>
                <p class="text-sm">Tu seguridad es lo más importante. Por favor, contacta uno de estos servicios:</p>
              </div>
            </div>

            <div class="space-y-3">
              <div class="border border-base-300 p-4 rounded-xl">
                <h4 class="font-semibold flex items-center gap-2">
                  <span class="text-error">📞</span> Línea 113 - Salud Mental (Minsa)
                </h4>
                <p class="text-sm text-base-content/60 mt-1">Disponible 24/7</p>
              </div>
              <div class="border border-base-300 p-4 rounded-xl">
                <h4 class="font-semibold flex items-center gap-2">
                  <span class="text-primary">📞</span> (01) 284-2266 - Línea de Ayuda Emocional
                </h4>
                <p class="text-sm text-base-content/60 mt-1">Lunes a Sábado, 8am - 8pm</p>
              </div>
              <div class="border border-base-300 p-4 rounded-xl">
                <h4 class="font-semibold flex items-center gap-2">
                  <span class="text-accent">🏥</span> Hospital de Emergencias Psiquiátricas
                </h4>
                <p class="text-sm text-base-content/60 mt-1">Jr. Eloy Espinoza 709, Cercado de Lima</p>
              </div>
            </div>

            <a routerLink="/" class="btn btn-primary w-full mt-6">Volver al inicio</a>
          }

        </div>
      </div>
    </main>
  `
})
export class ScreeningComponent {
  constructor(private router: Router) {}

  currentStep = signal<ScreeningStep>('edad');
  selectedEdad = signal<string | null>(null);
  tieneConsentimiento = signal<boolean | null>(null);
  seguridadResponse = signal<string | null>(null);
  esMenor = signal(false);

  edadOptions = [
    { value: 'menor12', label: 'Menor de 12 años' },
    { value: '12-17', label: 'Entre 12 y 17 años' },
    { value: '18+', label: '18 años o más' }
  ];

  situacionOptions: SituacionOption[] = [
    { value: 'ansiedad', label: 'Ansiedad o estrés cotidiano', emoji: '😰', checked: false },
    { value: 'duelo', label: 'Duelo o pérdida reciente', emoji: '💔', checked: false },
    { value: 'relaciones', label: 'Problemas de relación/familia', emoji: '👥', checked: false },
    { value: 'autoestima', label: 'Baja autoestima o inseguridad', emoji: '💪', checked: false },
    { value: 'crisis', label: 'Crisis personal puntual', emoji: '😓', checked: false },
    { value: 'otro', label: 'Otro', emoji: '💬', checked: false }
  ];

  progressValue(): number {
    switch (this.currentStep()) {
      case 'edad':
      case 'tutor':
        return 33;
      case 'situacion':
        return 66;
      case 'seguridad':
        return 100;
      default:
        return 0;
    }
  }

  stepNumber(): number {
    switch (this.currentStep()) {
      case 'edad':
      case 'tutor':
        return 1;
      case 'situacion':
        return 2;
      case 'seguridad':
        return 3;
      default:
        return 1;
    }
  }

  nextFromEdad(): void {
    const edad = this.selectedEdad();
    if (edad === 'menor12') {
      this.currentStep.set('menor');
    } else if (edad === '12-17') {
      this.esMenor.set(true);
      this.currentStep.set('tutor');
    } else {
      this.esMenor.set(false);
      this.currentStep.set('situacion');
    }
  }

  nextFromTutor(): void {
    if (this.tieneConsentimiento()) {
      this.currentStep.set('situacion');
    } else {
      alert('Consulta con tu tutor y vuelve cuando tengas autorización.');
      this.router.navigate(['/']);
    }
  }

  goBack(): void {
    if (this.esMenor()) {
      this.currentStep.set('tutor');
    } else {
      this.currentStep.set('edad');
    }
  }

  hasSituacionSelected(): boolean {
    return this.situacionOptions.some(o => o.checked);
  }

  nextFromSeguridad(): void {
    if (this.seguridadResponse() === 'si') {
      this.currentStep.set('crisis');
    } else {
      // Guardar datos y navegar a resultados
      const screeningData = {
        edad: this.selectedEdad(),
        esMenor: this.esMenor(),
        situaciones: this.situacionOptions.filter(o => o.checked).map(o => o.value)
      };
      sessionStorage.setItem('screeningData', JSON.stringify(screeningData));
      this.router.navigate(['/comenzar/resultados']);
    }
  }
}
