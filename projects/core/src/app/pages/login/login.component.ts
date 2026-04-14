import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthPageLayoutComponent } from 'design-system';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [AuthPageLayoutComponent, FormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginPageComponent {
  email = '';
  password = '';
  error = '';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  onSubmit(): void {
    this.error = '';
    if (!this.email.trim() || !this.password.trim()) {
      this.error = 'Ingresa correo y contraseña.';
      return;
    }
    this.auth.login();
    void this.router.navigateByUrl('/app/contactos');
  }
}
