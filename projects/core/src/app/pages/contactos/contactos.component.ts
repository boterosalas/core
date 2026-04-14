import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ComponentCardComponent, PageBreadcrumbComponent } from 'design-system';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-contactos-page',
  imports: [PageBreadcrumbComponent, ComponentCardComponent],
  templateUrl: './contactos.component.html',
})
export class ContactosPageComponent {
  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
