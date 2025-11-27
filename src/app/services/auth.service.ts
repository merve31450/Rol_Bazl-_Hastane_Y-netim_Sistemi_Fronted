import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

export type Role = 'PATIENT' | 'DOCTOR';

export interface AppUser {
  id: number;
  email: string;
  firstName?: string;
  role?: Role;
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<AppUser | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const token = localStorage.getItem('token');
    if (token) this.setUserFromToken(token);
  }

  // ---------------- HTTP ----------------

  login(body: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.base}/login`, body);
  }

  register(body: {
    firstName: string;
    lastName?: string;
    email: string;
    password: string;
    role?: Role;
    department?: string;  
  }) {
    return this.http.post<{ token: string }>(`${this.base}/register`, body);
  }

  // ---------------- GETTERS ----------------

  get token(): string | null {
    return this.currentUserSubject.value?.token ?? null;
  }

  get role(): Role | undefined {
    return this.currentUserSubject.value?.role;
  }

  get currentUser(): AppUser | null {
    return this.currentUserSubject.value;
  }

  // ---------------- GENEL ----------------

  setTokenAndUser(token: string) {
    localStorage.setItem('token', token);
    this.setUserFromToken(token);
  }

  logout() {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
  }

  // ---------------- JWT PARSE ----------------

  private setUserFromToken(token: string) {
    const payload = this.decodeJwt(token);
    console.log(' JWT payload:', payload);

    const id = Number(payload.id);
    const roleStr = payload.role;

    if (!id || isNaN(id)) {
      console.warn("Token içindeki ID hatalı!");
    }

    const role = roleStr === 'PATIENT' || roleStr === 'DOCTOR' ? roleStr : undefined;

    this.currentUserSubject.next({
      id,
      email: payload.sub || '',
      firstName: payload.firstName,
      role,
      token
    });
  }

  private decodeJwt(t: string): any {
    try {
      const [, payload] = t.split('.');
      return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    } catch {
      return {};
    }
  }
}
