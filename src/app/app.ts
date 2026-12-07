import { Component, TemplateRef, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  NgbCollapse,
  NgbDropdown,
  NgbDropdownItem,
  NgbDropdownMenu,
  NgbDropdownToggle,
  NgbModal,
} from '@ng-bootstrap/ng-bootstrap';
import { menuLateral } from './animations/menu.animation';
import { AuthService } from './services/auth.service';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgbCollapse,
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    NgbDropdownItem,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  animations: [menuLateral],
})
export class App {
  protected readonly title = signal('Catálogo Rick and Morty');

  menuCerrado = true;
  menuLateralAbierto = false;

  auth = inject(AuthService);
  private router = inject(Router);
  private modal = inject(NgbModal);

  alternarMenuLateral(): void {
    this.menuLateralAbierto = !this.menuLateralAbierto;
  }

  cerrarMenuLateral(): void {
    this.menuLateralAbierto = false;
  }

  confirmarCierre(contenido: TemplateRef<unknown>): void {
    this.modal.open(contenido, { centered: true }).result.then(
      () => this.cerrarSesion(),
      () => {}
    );
  }

  cerrarSesion(): void {
    this.auth.logout();
    this.menuCerrado = true;
    this.router.navigate(['/inicio']);
  }
}
