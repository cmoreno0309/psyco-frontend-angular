import { Component, signal, OnInit, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { PsicologoService } from '../../../../core/services/psicologo.service';
import { Psicologo } from '../../../../core/interfaces/psicologo.interface';



@Component({
  selector: 'app-resultados',
  standalone: true,
  imports: [RouterLink, NavbarComponent],
  templateUrl: './resultados.component.html'
})
export class ResultadosComponent implements OnInit {
  private psicologoService = inject(PsicologoService);
  private router = inject(Router);
// Estado de carga
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  // Psicólogos desde el backend
  private psicologosOriginales = signal<Psicologo[]>([]);

  // Criterio de ordenamiento
  ordenarPor = signal<'match' | 'rating' | 'experiencia' | 'resenas'>('match');

  // Psicólogos ordenados (computed)
  psicologos = computed(() => {
    const lista = [...this.psicologosOriginales()];
    const criterio = this.ordenarPor();

    switch (criterio) {
      case 'match':
        return lista.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

      case 'rating':
        return lista.sort((a, b) => b.calificacion - a.calificacion);

      case 'experiencia':
        return lista.sort((a, b) => {
          const semestreA = parseInt(a.semestre.match(/\d+/)?.[0] || '0');
          const semestreB = parseInt(b.semestre.match(/\d+/)?.[0] || '0');
          return semestreB - semestreA;
        });

      case 'resenas':
        return lista.sort((a, b) => b.numResenas - a.numResenas);

      default:
        return lista;
    }
  });

  ngOnInit() {
    this.cargarPsicologos();
  }

  cargarPsicologos() {
    this.cargando.set(true);
    this.error.set(null);

    // Obtener el perfil del paciente del localStorage (de las preguntas de matching)
    const perfilPaciente = this.obtenerPerfilPaciente();

    this.psicologoService.obtenerPsicologosRecomendados(perfilPaciente).subscribe({
      next: (psicologos) => {
        this.psicologosOriginales.set(psicologos);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al cargar psicólogos:', error);
        this.error.set('No pudimos cargar los psicólogos. Por favor, intenta de nuevo.');
        this.cargando.set(false);
      }
    });
  }

  private obtenerPerfilPaciente() {
    // Obtener las respuestas del matching del localStorage o servicio
    const matchingData = localStorage.getItem('matchingData');
    if (matchingData) {
      return JSON.parse(matchingData);
    }
    return undefined;
  }

  cambiarOrden(criterio: 'match' | 'rating' | 'experiencia' | 'resenas') {
    this.ordenarPor.set(criterio);
  }

  seleccionarPsicologo(psi: Psicologo) {
    // Guardar el psicólogo seleccionado
    sessionStorage.setItem('psicologoSeleccionado', JSON.stringify(psi));
    console.log('Psicólogo seleccionado:', psi);
    // Navegar al registro
    this.router.navigate(['/comenzar/registro']);
  }

  reintentar() {
    this.cargarPsicologos();
  }
}
