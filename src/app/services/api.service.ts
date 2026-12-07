import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of, throwError } from 'rxjs';
import { Personaje, Post, RespuestaApi } from '../interfaces/personaje.interface';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private url = 'https://rickandmortyapi.com/api/character';
  private urlPosts = 'https://jsonplaceholder.typicode.com/posts';

  getAll(pagina = 1, nombre = ''): Observable<RespuestaApi> {
    let consulta = `${this.url}?page=${pagina}`;
    if (nombre.trim() !== '') {
      consulta += `&name=${encodeURIComponent(nombre.trim())}`;
    }

    return this.http.get<RespuestaApi>(consulta).pipe(
      catchError(err => {
        // La API responde 404 cuando la búsqueda no encuentra nada
        if (err.status === 404) {
          const vacio: RespuestaApi = {
            info: { count: 0, pages: 0, next: null, prev: null },
            results: []
          };
          return of(vacio);
        }
        console.error(err);
        return throwError(() => new Error('No se pudo obtener la información'));
      })
    );
  }

  getById(id: number): Observable<Personaje> {
    return this.http.get<Personaje>(`${this.url}/${id}`);
  }

  // Extra: POST a JSONPlaceholder
  crearPost(post: Post): Observable<Post> {
    return this.http.post<Post>(this.urlPosts, post).pipe(
      catchError(err => {
        console.error(err);
        return throwError(() => new Error('No se pudo enviar el formulario'));
      })
    );
  }
}
