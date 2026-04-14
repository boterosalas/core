import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ComponentCardComponent, PageBreadcrumbComponent } from 'design-system';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-integraciones-page',
  imports: [PageBreadcrumbComponent, ComponentCardComponent],
  templateUrl: './integraciones.component.html',
})
export class IntegracionesPageComponent {
  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
