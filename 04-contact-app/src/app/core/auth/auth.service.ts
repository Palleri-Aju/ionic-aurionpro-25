import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

interface AuthResponse {
  accessToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private tokenKey = 'contactapp_token';

  get token(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }

  login(username: string, password: string) {
    return this.http.post<AuthResponse>(
      `${environment.apiBaseUrl}/auth/login`,
      { username, password }
    );
  }

  register(username: string, password: string) {
    return this.http.post(`${environment.apiBaseUrl}/auth/register`, {
      username,
      password,
    });
  }

  saveToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.router.navigateByUrl('/auth', { replaceUrl: true });
  }
}
