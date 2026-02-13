import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Psicologo, Stats } from '../interfaces/psicologo.interface';
import { Paciente } from '../interfaces/paciente.interface';
import { Cita } from '../interfaces/paciente.interface';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: {
    code: string;
    message: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PsicologoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/psicologos`;

  // Obtener estadísticas del psicólogo
  getStats(): Observable<ApiResponse<Stats>> {
    return this.http.get<ApiResponse<Stats>>(`${this.apiUrl}/me/stats`);
  }

  // Obtener citas del psicólogo
  getMisCitas(fecha?: string, estado?: string): Observable<ApiResponse<Cita[]>> {
    let url = `${this.apiUrl}/me/citas`;
    const params: string[] = [];

    if (fecha) params.push(`fecha=${fecha}`);
    if (estado) params.push(`estado=${estado}`);

    if (params.length > 0) {
      url += '?' + params.join('&');
    }

    return this.http.get<ApiResponse<Cita[]>>(url);
  }

  // Obtener pacientes asignados
  getMisPacientes(): Observable<ApiResponse<Paciente[]>> {
    return this.http.get<ApiResponse<Paciente[]>>(`${this.apiUrl}/me/pacientes`);
  }

  // Obtener mi perfil
  getMiPerfil(): Observable<ApiResponse<Psicologo>> {
    return this.http.get<ApiResponse<Psicologo>>(`${this.apiUrl}/me/profile`);
  }

  // Actualizar mi perfil
  actualizarPerfil(data: Partial<Psicologo>): Observable<ApiResponse<Psicologo>> {
    return this.http.put<ApiResponse<Psicologo>>(`${this.apiUrl}/me/profile`, data);
  }


   /**
   * Obtener todos los psicólogos con filtros opcionales
   * GET /api/v1/psicologos
   */
  obtenerPsicologos(filtros?: {
    modalidad?: 'ONLINE' | 'PRESENCIAL' | 'AMBOS';
    especialidad?: string;
    universidad?: string;
    disponible?: boolean;
  }): Observable<Psicologo[]> {
    let params = new HttpParams();

    if (filtros?.modalidad) {
      params = params.set('modalidad', filtros.modalidad);
    }
    if (filtros?.especialidad) {
      params = params.set('especialidad', filtros.especialidad);
    }
    if (filtros?.universidad) {
      params = params.set('universidad', filtros.universidad);
    }
    if (filtros?.disponible !== undefined) {
      params = params.set('disponible', filtros.disponible.toString());
    }

    return this.http.get<ApiResponse<Psicologo[]>>(this.apiUrl, { params }).pipe(
      map(response => {
        if (response.success) {
          // Agregar campos calculados para el frontend
          return response.data.map(psi => ({
            ...psi,
            matchScore: this.calcularMatchScore(psi) // Placeholder
          }));
        }
        return [];
      }),
      catchError(error => {
        console.error('Error al obtener psicólogos:', error);
        return of([]);
      })
    );
  }

    // Método para obtener un psicólogo por ID
   obtenerPsicologoPorId(id: string): Observable<Psicologo | null> {
    return this.http.get<ApiResponse<Psicologo>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (response.success) {
          return {
            ...response.data
          };
        }
        return null;
      }),
      catchError(error => {
        console.error('Error al obtener psicólogo:', error);
        return of(null);
      })
    );
  }

    /**
   * Buscar psicólogos por especialidad
   */
  buscarPorEspecialidad(especialidad: string): Observable<Psicologo[]> {
    return this.obtenerPsicologos({ especialidad });
  }

  /**
   * Obtener psicólogos recomendados basado en el perfil del paciente
   * (Esta lógica puede hacerse en el frontend o en el backend)
   */
  obtenerPsicologosRecomendados(perfilPaciente?: {
    situaciones?: string[];
    rangoEdad?: string;
    modalidad?: 'online' | 'presencial';
  }): Observable<Psicologo[]> {
    const filtros: any = {
      disponible: true
    };

    if (perfilPaciente?.modalidad) {
      filtros.modalidad = perfilPaciente.modalidad;
    }

    return this.obtenerPsicologos(filtros).pipe(
      map(psicologos => {
        // Calcular match score basado en el perfil
        return psicologos.map(psi => ({
          ...psi,
          matchScore: this.calcularMatchConPerfil(psi, perfilPaciente)
        }))
        .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
        .slice(0, 10); // Retornar top 10
      })
    );
  }

private calcularMatchScore(psicologo: Psicologo): number {
    let score = 70; // Score base

    // +10 si tiene buena calificación
    if (psicologo.calificacion >= 4.5) {
      score += 10;
    }

    // +10 si tiene muchas reseñas
    if (psicologo.numResenas > 20) {
      score += 10;
    }

    // +5 si acepta nuevos pacientes
    if (psicologo.aceptaNuevosPacientes) {
      score += 5;
    }

    // +5 si tiene modalidad online (más flexible)
    if (psicologo.modalidad === 'online' || psicologo.modalidad === 'ambos') {
      score += 5;
    }

    return Math.min(score, 100);
  }

  private calcularMatchConPerfil(
    psicologo: Psicologo,
    perfil?: { situaciones?: string[]; rangoEdad?: string; modalidad?: string }
  ): number {
    if (!perfil) {
      return this.calcularMatchScore(psicologo);
    }

    let score = 60; // Score base

    // Match con modalidad preferida
    if (perfil.modalidad) {
      if (psicologo.modalidad === perfil.modalidad || psicologo.modalidad === 'ambos') {
        score += 15;
      }
    }

    // Match con áreas de interés
    if (perfil.situaciones && perfil.situaciones.length > 0) {
      const matchEspecialidades = psicologo.areas.some(esp =>
        perfil.situaciones!.some(sit =>
          esp.toLowerCase().includes(sit.toLowerCase()) ||
          sit.toLowerCase().includes(esp.toLowerCase())
        )
      );

      if (matchEspecialidades) {
        score += 20;
      }
    }

    // Calidad del psicólogo
    score += Math.min((psicologo.calificacion / 5) * 15, 15);

    // Experiencia (número de reseñas)
    score += Math.min((psicologo.numResenas / 50) * 10, 10);

    return Math.min(Math.round(score), 100);
  }


}
