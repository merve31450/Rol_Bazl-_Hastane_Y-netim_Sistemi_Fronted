import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService, Role } from '../services/auth.service';
import { Router } from '@angular/router';

type RegisterModel = {
  firstName:  string;
  lastName:   string;
  username:   string;
  email:      string;
  password:   string;
  role:       Role | '';
  department?: string;
  termsAgreed: boolean;
};

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  model: RegisterModel = {
    firstName:   '',
    lastName:    '',
    username:    '',
    email:       '',
    password:    '',
    role:        '',
    department:  '',
    termsAgreed: false,
  };

  busy  = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  goToLogin(): void {
    this.router.navigateByUrl('/login');
  }

  register(f: NgForm): void {
    if (f.invalid) return;

    const body: any = {
      firstName:  this.model.firstName.trim(),
      lastName:   this.model.lastName.trim(),
      username:   this.model.username.trim(),
      email:      this.model.email.trim(),
      password:   this.model.password,
      role:       this.model.role || undefined,
      department: this.model.role === 'DOCTOR'
                  ? this.model.department?.trim()
                  : undefined,
      termsAgreed: this.model.termsAgreed
    };

    this.busy  = true;
    this.error = '';

    this.auth.register(body).subscribe({
      next: () => {
        this.auth.setTokenAndUser(this.auth.token!);
        this.router.navigateByUrl('/');
        f.resetForm();
      },
      error: err => {
        this.error = err.error?.message || 'Kayıt başarısız';
        this.busy  = false;
      },
      complete: () => this.busy = false
    });
  }
}
