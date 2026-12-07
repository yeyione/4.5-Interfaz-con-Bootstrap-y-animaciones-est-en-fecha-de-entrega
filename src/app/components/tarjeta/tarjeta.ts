import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-tarjeta',
  imports: [RouterLink, NgbTooltip],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css',
})
export class Tarjeta {
  personaje = input.required<Personaje>();
  quitar = output<void>();

  claseEstado(): string {
    switch (this.personaje().status) {
      case 'Alive':
        return 'bg-success';
      case 'Dead':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }
}
