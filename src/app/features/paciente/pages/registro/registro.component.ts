import { Component, signal, OnInit, inject, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { PsicologoSeleccionado, RegistroStep } from '../../../../core/interfaces/psicologo.interface';
import { RegistroService } from '../../../../core/services/registro.service';



@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [RouterLink, FormsModule, NavbarComponent],
  templateUrl: './registro.component.html'
})
export class RegistroComponent implements OnInit {
  private router = inject(Router);
  private registroService = inject(RegistroService);

  currentStep = signal<RegistroStep>(1);
  psicologo = signal<any>(null);
  esMenor = signal(false);
  aceptaTerminos = false;
  procesandoPago = signal(false);
  errorPago = signal<string | null>(null);

  formData = {
    nombre: '',
    apellidos: '',
    email: '',
    fechaNacimiento: '',
    telefono: '',
    tutorNombre: '',
    tutorTelefono: '',
    motivoDetalle: '',
    modalidad: 'online',
    terapiaPrevia: false,
    medicacion: '',
    fecha: '',
    hora: '09:00'
  };

  paso1Valido(): boolean {
  const { nombre, apellidos, email, fechaNacimiento, telefono } = this.formData;
  const basico = !!(nombre && apellidos && email && fechaNacimiento && telefono);

  if (this.esMenor()) {
    return basico && !!(this.formData.tutorNombre && this.formData.tutorTelefono);
  }
  return basico;
 }

 paso2Valido(): boolean {
  return !!(this.formData.motivoDetalle && this.formData.modalidad);
}

paso3Valido(): boolean {
  return !!(this.formData.fecha && this.formData.hora && this.aceptaTerminos);
}

  ngOnInit(): void {
    // Cargar psicólogo seleccionado
    const psiData = sessionStorage.getItem('psicologoSeleccionado');
    if (psiData) {
      this.psicologo.set(JSON.parse(psiData));
    } else {
      this.router.navigate(['/comenzar/resultados']);
      return;
    }

    // Verificar si es menor
    const screeningData = sessionStorage.getItem('screeningData');
    if (screeningData) {
      const data = JSON.parse(screeningData);
      this.esMenor.set(data.esMenor || false);
    }

    // Iniciar o recuperar registro
    const registroExistente = this.registroService.registroData();
    if (registroExistente) {
      // Restaurar datos del formulario
      this.restaurarFormulario(registroExistente);
      this.currentStep.set(registroExistente.pasoActual);
    } else {
      // Iniciar nuevo registro
      this.registroService.iniciarRegistro(this.psicologo()?.id, this.esMenor());
    }
  }

  avanzarPaso1(): void {
    if (!this.paso1Valido()) {
      alert('Por favor completa todos los campos requeridos');
      return;
    }

    this.registroService.guardarPaso1({
      nombre: this.formData.nombre,
      apellidos: this.formData.apellidos,
      email: this.formData.email,
      fechaNacimiento: this.formData.fechaNacimiento,
      telefono: this.formData.telefono,
      ...(this.esMenor() && {
        tutorNombre: this.formData.tutorNombre,
        tutorTelefono: this.formData.tutorTelefono
      })
    });

    this.currentStep.set(2);
  }

  avanzarPaso2(): void {
    if (!this.paso2Valido()) {
      alert('Por favor completa todos los campos requeridos');
      return;
    }

    this.registroService.guardarPaso2({
      motivoDetalle: this.formData.motivoDetalle,
      modalidad: this.formData.modalidad as 'online' | 'presencial',
      terapiaPrevia: this.formData.terapiaPrevia,
      medicacion: this.formData.medicacion
    });

    this.currentStep.set(3);
  }

  procesarPago(): void {
    if (!this.paso3Valido()) {
      alert('Por favor completa todos los campos y acepta los términos');
      return;
    }

    this.procesandoPago.set(true);
    this.errorPago.set(null);

    // Guardar paso 3
    this.registroService.guardarPaso3({
      fecha: this.formData.fecha,
      hora: this.formData.hora
    });

    // Enviar al backend
    this.registroService.completarRegistro().subscribe({
      next: (response) => {
        if (response.success) {
          // Guardar token y usuario
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('user', JSON.stringify({
            id: response.data.userId,
            email: response.data.email,
            role: 'paciente',
            nombre: response.data.nombre
          }));

          // Limpiar registro
          this.registroService.limpiarRegistro();

          // Mostrar confirmación
          this.currentStep.set('confirmacion');
          this.procesandoPago.set(false);
        }
      },
      error: (error) => {
        console.error('Error al procesar registro:', error);
        this.errorPago.set('Hubo un error al procesar tu registro. Por favor intenta nuevamente.');
        this.procesandoPago.set(false);
      }
    });
  }

  irAlDashboard(): void {
    this.router.navigate(['/paciente/dashboard']);
  }

  private restaurarFormulario(registro: any): void {
    if (registro.paso1) {
      Object.assign(this.formData, registro.paso1);
    }
    if (registro.paso2) {
      Object.assign(this.formData, registro.paso2);
    }
    if (registro.paso3) {
      Object.assign(this.formData, registro.paso3);
    }
  }
}
