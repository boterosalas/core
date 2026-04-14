import { Injectable } from '@angular/core';

const SESSION_KEY = 'core.authenticated';

@Injectable({ providedIn: 'root' })
export class AuthService {
  isAuthenticated(): boolean {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  }

  login(): void {
    sessionStorage.setItem(SESSION_KEY, '1');
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
  }
}
