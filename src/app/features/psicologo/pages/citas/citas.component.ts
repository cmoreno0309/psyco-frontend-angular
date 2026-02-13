import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { PsicologoService } from '../../../../core/services/psicologo.service';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { Cita, CitaDisplay } from '../../../../core/interfaces/paciente.interface';



@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [RouterLink, FormsModule,NgClass],
  templateUrl: './citas.component.html'
})
export class CitasComponent implements OnInit {

private psicologoService = inject(PsicologoService);

  loading = signal(true);
  error = signal<string | null>(null);
  searchTerm = signal('');
  filtroEstado = signal<string>('todos');

  citas = signal<CitaDisplay[]>([]);

  // Citas filtradas
  citasFiltradas = computed(() => {
    let resultado = this.citas();

    // Filtrar por estado
    if (this.filtroEstado() !== 'todos') {
      resultado = resultado.filter(c => c.estado === this.filtroEstado());
    }

    // Filtrar por búsqueda
    const search = this.searchTerm().toLowerCase();
    if (search) {
      resultado = resultado.filter(c =>
        c.pacienteNombre.toLowerCase().includes(search) ||
        c.fecha.toLowerCase().includes(search)
      );
    }

    return resultado;
  });

  // Contadores para los tabs
  contadores = computed(() => {
    const todas = this.citas();
    return {
      todos: todas.length,
      confirmada: todas.filter(c => c.estado === 'CONFIRMADA').length,
      pendiente: todas.filter(c => c.estado === 'PENDIENTE').length,
      completada: todas.filter(c => c.estado === 'COMPLETADA').length
    };
  });

  ngOnInit(): void {
    this.cargarCitas();
  }

  cargarCitas(): void {
    this.loading.set(true);
    this.error.set(null);

    this.psicologoService.getMisCitas().subscribe({
      next: (response) => {
        if (response.success) {
          this.citas.set(this.mapearCitas(response.data));
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error cargando citas:', err);
        this.error.set('Error al cargar las citas');
        this.loading.set(false);
      }
    });
  }

  private mapearCitas(citas: Cita[]): CitaDisplay[] {
    return citas.map(cita => {
      const fechaObj = new Date(cita.fecha);
      return {
        id: cita.id,
        pacienteId: cita.pacienteId,
        pacienteNombre: `${cita.paciente.nombre} ${cita.paciente.apellidos}`,
        pacienteIniciales: this.getIniciales(cita.paciente.nombre, cita.paciente.apellidos),
        fecha: this.formatearFecha(fechaObj),
        fechaCompleta: fechaObj,
        hora: cita.horaInicio,
        duracion: cita.duracion,
        tipo: `Sesión ${cita.numeroSesion} • ${cita.modalidad}`,
        estado: cita.estado,
        modalidad: cita.modalidad
      };
    });
  }

  private getIniciales(nombre: string, apellidos: string): string {
    return (nombre[0] + (apellidos?.[0] || '')).toUpperCase();
  }

  private formatearFecha(fecha: Date): string {
    const dias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    return `${dias[fecha.getDay()]} ${fecha.getDate()}`;
  }

  cambiarFiltro(estado: string): void {
    this.filtroEstado.set(estado);
  }

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchTerm.set(target.value);
  }

  getEstadoClass(estado: string): string {
    const clases: Record<string, string> = {
      'CONFIRMADA': 'badge-success',
      'PENDIENTE': 'badge-warning',
      'COMPLETADA': 'badge-info',
      'CANCELADA': 'badge-error',
      'NO_ASISTIO': 'badge-ghost'
    };
    return clases[estado] || 'badge-ghost';
  }

  iniciarSesion(cita: CitaDisplay): void {
    console.log('Iniciando sesión con:', cita.pacienteNombre);
    // TODO: Abrir videollamada o ir a sala de sesión
  }

  verDetalles(cita: CitaDisplay): void {
    console.log('Ver detalles:', cita.id);
    // TODO: Abrir modal con detalles
  }

  reprogramar(cita: CitaDisplay): void {
    console.log('Reprogramar:', cita.id);
    // TODO: Abrir modal para reprogramar
  }

  cancelar(cita: CitaDisplay): void {
    if (confirm(`¿Estás seguro de cancelar la cita con ${cita.pacienteNombre}?`)) {
      console.log('Cancelando cita:', cita.id);
      // TODO: Llamar al servicio para cancelar
    }
  }

  bloquearHorario(): void {
    console.log('Bloquear horario');
    // TODO: Abrir modal para bloquear horario
  }

}
