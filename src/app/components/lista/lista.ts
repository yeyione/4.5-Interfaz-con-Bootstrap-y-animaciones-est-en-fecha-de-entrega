import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import { listaAnimacion, quitarAnimacion } from '../../animations/lista.animation';
import { InfoPaginacion, Personaje } from '../../interfaces/personaje.interface';
import { ApiService } from '../../services/api.service';
import { Tarjeta } from '../tarjeta/tarjeta';

@Component({
  selector: 'app-lista',
  imports: [Tarjeta, NgbPagination],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
  animations: [listaAnimacion, quitarAnimacion],
})
export class Lista implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private peticion?: Subscription;

  personajes = signal<Personaje[]>([]);
  cargando = signal(true);
  error = signal('');


  pagina = signal(1);
  info = signal<InfoPaginacion | null>(null);
  busqueda = signal('');

  ngOnInit(): void {

    this.route.queryParamMap.subscribe((params) => {
      this.pagina.set(Number(params.get('pagina')) || 1);
      this.busqueda.set(params.get('name') ?? '');
      this.cargar();
    });
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');
    this.personajes.set([]);


    this.peticion?.unsubscribe();

    this.peticion = this.api.getAll(this.pagina(), this.busqueda()).subscribe({
      next: (respuesta) => {
        this.personajes.set(respuesta.results);
        this.info.set(respuesta.info);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      },
    });
  }

  quitar(id: number): void {
    this.personajes.update((lista) => lista.filter((p) => p.id !== id));
  }

  buscar(texto: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { name: texto.trim() || null, pagina: 1 },
      queryParamsHandling: 'merge',
    });
  }

  irAPagina(n: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { pagina: n },
      queryParamsHandling: 'merge',
    });
  }
}
