// src/app/core/services/registro.service.ts
import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PacienteCreado, RegistroData } from '../interfaces/paciente.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RegistroService {
  private http = inject(HttpClient);
  private STORAGE_KEY = 'registroEnProgreso';
  private apiUrl = `${environment.apiUrl}/pacientes`;

  // Signal con los datos del registro
  registroData = signal<RegistroData | null>(this.cargarDesdeStorage());

  /**
   * Iniciar nuevo registro
   */
  iniciarRegistro(psicologoId: string, esMenor: boolean) {
    this.registroData.set({
      pasoActual: 1,
      psicologoId,
      esMenor
    });
    this.guardarEnStorage();
  }

  /**
   * Guardar datos del Paso 1
   */
  guardarPaso1(data: RegistroData['paso1']) {
    const actual = this.registroData();
    if (actual) {
      this.registroData.set({
        ...actual,
        paso1: data,
        pasoActual: 2
      });
      this.guardarEnStorage();
    }
  }

  /**
   * Guardar datos del Paso 2
   */
  guardarPaso2(data: RegistroData['paso2']) {
    const actual = this.registroData();
    if (actual) {
      this.registroData.set({
        ...actual,
        paso2: data,
        pasoActual: 3
      });
      this.guardarEnStorage();
    }
  }

  /**
   * Guardar datos del Paso 3
   */
  guardarPaso3(data: RegistroData['paso3']) {
    const actual = this.registroData();
    if (actual) {
      this.registroData.set({
        ...actual,
        paso3: data
      });
      this.guardarEnStorage();
    }
  }

  /**
   * Completar registro y enviar al backend
   */
  completarRegistro(): Observable<{ success: boolean; data: PacienteCreado }> {
    const registro = this.registroData();

    if (!registro || !registro.paso1 || !registro.paso2 || !registro.paso3) {
      throw new Error('Faltan datos del registro');
    }

    const payload = {
      // Datos personales
      nombre: registro.paso1.nombre,
      apellidos: registro.paso1.apellidos,
      email: registro.paso1.email,
      telefono: registro.paso1.telefono,
      fechaNacimiento: registro.paso1.fechaNacimiento,

      // Tutor (si es menor)
      ...(registro.esMenor && {
        tutorNombre: registro.paso1.tutorNombre,
        tutorTelefono: registro.paso1.tutorTelefono
      }),

      // Motivo y salud
      motivoConsulta: registro.paso2.motivoDetalle,
      modalidad: registro.paso2.modalidad.toUpperCase(),
      terapiaPrevia: registro.paso2.terapiaPrevia,
      medicacion: registro.paso2.medicacion || 'Ninguno',

      // Psicólogo asignado
      psicologoId: registro.psicologoId,

      // Sesiones
      sesionesCompradas: 1,

      // Datos de la primera cita
      primeraFecha: registro.paso3.fecha,
      primeraHora: registro.paso3.hora
    };

    return this.http.post<{ success: boolean; data: PacienteCreado }>(
      this.apiUrl,
      payload
    );
  }

  /**
   * Limpiar el registro
   */
  limpiarRegistro() {
    localStorage.removeItem(this.STORAGE_KEY);
    sessionStorage.removeItem('screeningData');
    sessionStorage.removeItem('psicologoSeleccionado');
    this.registroData.set(null);
  }

  /**
   * Verificar si hay registro en progreso
   */
  tieneRegistroEnProgreso(): boolean {
    return this.registroData() !== null;
  }

  /**
   * Guardar en localStorage
   */
  private guardarEnStorage() {
    const data = this.registroData();
    if (data) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    }
  }

  /**
   * Cargar desde localStorage
   */
  private cargarDesdeStorage(): RegistroData | null {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  }
}
