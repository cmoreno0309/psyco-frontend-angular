
export interface Psicologo {
  id: string;
  nombre: string;
  apellidos: string;
  universidad: string;
  semestre: string;
  especialidad: string;
  descripcion: string;
  calificacion: number;
  areas: string[];
  numResenas: number;
  aceptaNuevosPacientes: boolean;
  modalidad: 'online' | 'presencial' | 'ambos';
  precioSesion: number;
  matchScore?: number;
}

export interface Stats {
  pacientesActivos: number;
  citasHoy: number;
  citasSemana: number;
}

export type RegistroStep = 1 | 2 | 3 | 'confirmacion';

export interface PsicologoSeleccionado {
  id: string;
  nombre: string;
  iniciales: string;
}



