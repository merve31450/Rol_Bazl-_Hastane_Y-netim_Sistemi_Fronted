import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [CommonModule, FormsModule],
})
export class LoginComponent {
  model = {
    email: '',
    password: ''
  };

  busy = false;
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login(f: NgForm) {
  if (f.invalid || this.busy) return;

  this.busy = true;
  this.error = '';

  this.auth.login(this.model)
    .pipe(finalize(() => this.busy = false))
    .subscribe({
      next: (res) => {
        // 1) Gelen JWT token'ı kaydet → currentUser$ güncellenir
        this.auth.setTokenAndUser(res.token);

        // 2) Sadece panel’e yönlendir, rol kontrolünü RedirectByRoleComponent yapacak
        this.router.navigateByUrl('/panel');
      },
      error: (err) => {
        this.error = err?.error?.message || 'Giriş başarısız!';
      }
    });
}


  goToRegister() {
    this.router.navigate(['/register']);
  }
}
