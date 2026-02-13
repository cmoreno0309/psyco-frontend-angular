import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-psicologo-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './psicologo-layout.component.html'
})
export class PsicologoLayoutComponent {
  private authService = inject(AuthService);

  get userInitials(): string {
    const nombre = this.authService.currentUser()?.nombre || 'U';
    return nombre.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  get userName(): string {
    return this.authService.currentUser()?.nombre || 'Usuario';
  }

  logout(): void {
    this.authService.logout();
  }
}
