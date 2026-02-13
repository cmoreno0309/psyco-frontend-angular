
export interface Paciente {
  id: string;
  nombre: string;
  apellidos: string;
  telefono: string;
  modalidad: string;
  sesionesCompradas: number;
  sesionesCompletadas: number;
  createdAt: string;
}

export interface Cita {
  id: string;
  pacienteId: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  duracion: number;
  numeroSesion: number;
  estado: 'PENDIENTE' | 'CONFIRMADA' | 'COMPLETADA' | 'CANCELADA' | 'NO_ASISTIO';
  modalidad: 'ONLINE' | 'PRESENCIAL';
  paciente: {
    id: string;
    nombre: string;
    apellidos: string;
    telefono: string;
  };
}

export interface CitaDisplay {
  id: string;
  pacienteId: string;
  pacienteNombre: string;
  pacienteIniciales: string;
  fecha: string;
  fechaCompleta: Date;
  hora: string;
  duracion: number;
  tipo: string;
  estado: string;
  modalidad: string;
}

export interface RegistroData {
  // Paso 1: Datos personales
  paso1?: {
    nombre: string;
    apellidos: string;
    email: string;
    fechaNacimiento: string;
    telefono: string;
    tutorNombre?: string;
    tutorTelefono?: string;
  };

  // Paso 2: Motivo y salud
  paso2?: {
    motivoDetalle: string;
    modalidad: 'online' | 'presencial';
    terapiaPrevia: boolean;
    medicacion: string;
  };

  // Paso 3: Agendamiento
  paso3?: {
    fecha: string;
    hora: string;
  };

  pasoActual: 1 | 2 | 3;
  psicologoId: string;
  esMenor: boolean;
}

export interface PacienteCreado {
  id: string;
  userId: string;
  nombre: string;
  email: string;
  token: string;
}
