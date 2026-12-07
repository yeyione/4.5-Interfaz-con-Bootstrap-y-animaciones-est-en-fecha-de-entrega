import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Personaje } from '../../interfaces/personaje.interface';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-detalle',
  imports: [],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class Detalle implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);

  // Llega desde la ruta /catalogo/:id gracias a withComponentInputBinding()
  id = input.required<string>();

  personaje = signal<Personaje | null>(null);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    const numero = +this.id();

    if (isNaN(numero)) {
      this.error.set('El id "' + this.id() + '" no es válido.');
      this.cargando.set(false);
      return;
    }

    this.api.getById(numero).subscribe({
      next: (p) => {
        this.personaje.set(p);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 404) {
          this.error.set('No existe ningún personaje con el id ' + this.id() + '.');
        } else {
          this.error.set('No se pudo obtener la información');
        }
        this.cargando.set(false);
      },
    });
  }

  volver(): void {
    this.router.navigate(['/catalogo']);
  }
}
