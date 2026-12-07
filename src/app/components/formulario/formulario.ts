import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Post } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule, JsonPipe],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private api = inject(ApiService);

  titulo = '';
  cuerpo = '';

  enviando = signal(false);
  error = signal('');
  resultado = signal<Post | null>(null);

  enviar(): void {
    this.enviando.set(true);
    this.error.set('');
    this.resultado.set(null);

    const nuevo: Post = { title: this.titulo, body: this.cuerpo, userId: 1 };

    this.api.crearPost(nuevo).subscribe({
      next: (respuesta) => {
        this.resultado.set(respuesta);
        this.enviando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.enviando.set(false);
      },
    });
  }
}
