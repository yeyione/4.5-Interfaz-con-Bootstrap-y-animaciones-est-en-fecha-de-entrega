import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  usuario = '';
  password = '';
  error = signal('');

  entrar(): void {
    if (this.auth.login(this.usuario, this.password)) {
      this.router.navigate(['/admin']);
    } else {
      this.error.set('Usuario o contraseña incorrectos');
    }
  }
}
