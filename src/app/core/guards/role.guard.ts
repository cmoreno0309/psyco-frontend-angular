import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const requiredRole = route.data['role'] as string;
  const userRole = authService.userRole();

  if (userRole === requiredRole) {
    return true;
  }

  // Redirigir según el rol actual
  if (userRole === 'paciente') {
    router.navigate(['/paciente/dashboard']);
  } else if (userRole === 'psicologo') {
    router.navigate(['/psicologo/dashboard']);
  } else {
    router.navigate(['/']);
  }

  return false;
};
