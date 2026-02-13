import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface User {
  id: string;
  email: string;
  role: 'paciente' | 'psicologo' | 'admin';
  nombre?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  // Signals para estado reactivo
  private currentUserSignal = signal<User | null>(null);
  private tokenSignal = signal<string | null>(null);

  // Computed values
  isAuthenticated = computed(() => !!this.tokenSignal());
  currentUser = computed(() => this.currentUserSignal());
  userRole = computed(() => this.currentUserSignal()?.role);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadStoredAuth();
  }

  private loadStoredAuth(): void {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
      this.tokenSignal.set(token);
      this.currentUserSignal.set(JSON.parse(user));
    }
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        tap(response => {
          if (response.success) {

             let usuario: User = {
                id: response.data.user.id,
                email: response.data.user.email,
                role: response.data.user.role.toLocaleLowerCase() === 'paciente' ? 'paciente' : 'psicologo',
                nombre: response.data.user.nombre
              };

            this.setAuth(usuario, response.data.token);
            const redirectPath = usuario.role === 'paciente' ? '/paciente/dashboard' : '/psicologo/dashboard';

            console.log('redirectPath '+redirectPath);

            this.router.navigate([redirectPath]);


          }
        })
      );
  }

  register(data: { email: string; password: string; role: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data)
      .pipe(
        tap(response => {
          if (response.success) {
            this.setAuth(response.data.user, response.data.token);


          }
        })
      );
  }

  private setAuth(user: User, token: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    this.tokenSignal.set(token);
    this.currentUserSignal.set(user);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.tokenSignal.set(null);
    this.currentUserSignal.set(null);
    this.router.navigate(['/']);
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  // Para desarrollo/demo sin backend
  mockLogin(role: 'paciente' | 'psicologo'): void {
    const mockUser: User = {
      id: '1',
      email: role === 'paciente' ? 'paciente@demo.com' : 'psicologo@demo.com',
      role: role,
      nombre: role === 'paciente' ? 'Carlos Rodríguez' : 'Ana María Rojas'
    };
    this.setAuth(mockUser, 'mock-token-123');

    const redirectPath = role === 'paciente' ? '/paciente/dashboard' : '/psicologo/dashboard';
    this.router.navigate([redirectPath]);
  }
}
