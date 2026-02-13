import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { AuthService } from '../../../../core/services/auth.service';

interface Sesion {
  id: string;
  psicologoNombre: string;
  fecha: string;
  hora: string;
  estado: 'confirmada' | 'pendiente' | 'completada';
  numeroSesion: number;
}

@Component({
  selector: 'app-dashboard-paciente',
  standalone: true,
  imports: [RouterLink, NavbarComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  private authService = inject(AuthService);

  mostrarOferta = signal(true);

  sesiones = signal<Sesion[]>([
    {
      id: '1',
      psicologoNombre: 'Ana María Rojas',
      fecha: 'Lun 6',
      hora: '09:00',
      estado: 'confirmada',
      numeroSesion: 1
    }
  ]);

  progreso = signal({
    completadas: 0,
    pagadas: 1,
    pendientes: 1
  });

  get userName(): string {
    return this.authService.currentUser()?.nombre || 'Usuario';
  }
}
