import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  authService = inject(AuthService);

  get userInitials(): string {
    const nombre = this.authService.currentUser()?.nombre || 'U';
    return nombre.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  get dashboardLink(): string {
    const role = this.authService.userRole();
    return role === 'psicologo' ? '/psicologo/dashboard' : '/paciente/dashboard';
  }

  logout(): void {
    this.authService.logout();
  }
}
