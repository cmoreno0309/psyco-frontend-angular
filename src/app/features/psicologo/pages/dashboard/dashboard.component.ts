import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { PsicologoService } from '../../../../core/services/psicologo.service';
import { Stats } from '../../../../core/interfaces/psicologo.interface';
import { Cita } from '../../../../core/interfaces/paciente.interface';

interface CitaDisplay {
  id: string;
  pacienteNombre: string;
  pacienteIniciales: string;
  hora: string;
  duracion: string;
  descripcion: string;
  estado: string;
}

@Component({
  selector: 'app-dashboard-psicologo',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardPsicologoComponent implements OnInit{
  private authService = inject(AuthService);
  private psicologoService = inject(PsicologoService);

  loading = signal(true);
  error = signal<string | null>(null);

    stats = signal<Stats>({
    citasHoy: 0,
    pacientesActivos: 0,
    citasSemana: 0
  });

  citasHoy = signal<CitaDisplay[]>([]);

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.loading.set(true);
    this.error.set(null);

    // Cargar estadísticas
    this.psicologoService.getStats().subscribe({
      next: (response) => {
        if (response.success) {
          this.stats.set(response.data);
        }
      },
      error: (err) => {
        console.error('Error cargando stats:', err);
        this.error.set('Error al cargar estadísticas');
      }
    });

    const hoy = new Date().toISOString().split('T')[0];

     this.psicologoService.getMisCitas(hoy).subscribe({
      next: (response) => {
        if (response.success) {
          this.citasHoy.set(this.mapearCitas(response.data));
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error cargando citas:', err);
        this.error.set('Error al cargar citas');
        this.loading.set(false);
      }
    });
  }

   private mapearCitas(citas: Cita[]): CitaDisplay[] {
    return citas.map(cita => ({
      id: cita.id,
      pacienteNombre: `${cita.paciente.nombre} ${cita.paciente.apellidos}`,
      pacienteIniciales: this.getIniciales(cita.paciente.nombre, cita.paciente.apellidos),
      hora: cita.horaInicio,
      duracion: `${cita.duracion} min`,
      descripcion: `Sesión ${cita.numeroSesion} • ${cita.modalidad}`,
      estado: cita.estado.toLowerCase()
    }));
  }
  private getIniciales(nombre: string, apellidos: string): string {
    return (nombre[0] + (apellidos?.[0] || '')).toUpperCase();
  }

  get userName(): string {
    return this.authService.currentUser()?.nombre?.split(' ')[0] || 'Usuario';
  }

  get fechaHoy(): string {
    return new Date().toLocaleDateString('es-PE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}
