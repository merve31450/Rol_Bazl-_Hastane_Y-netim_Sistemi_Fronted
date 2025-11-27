// src/app/pages/redirect-by-role.component.ts
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  template: '' // Görünmez component sadece yönlendiriyor
})
export class RedirectByRoleComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  constructor() {
    const role = this.auth.role;

    if (role === 'DOCTOR') {
      this.router.navigate(['/panel/doctor/appointments']);
    } else if (role === 'PATIENT') {
      this.router.navigate(['/panel/patient-info']);
    } else {
      this.router.navigate(['/panel/dashboard']);
    }
  }
}
