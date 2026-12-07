import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  imports: [FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  nombre = '';
  notas = '';

  hayCambios = false;
  mensaje = signal('');

 
  alEscribir(): void {
    this.hayCambios = true;
    this.mensaje.set('');
  }

  guardar(): void {
    this.hayCambios = false;
    this.mensaje.set('Cambios guardados');
  }
}
