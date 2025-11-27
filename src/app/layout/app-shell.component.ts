// src/app/layout/app-shell.component.ts
import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, AppUser } from '../services/auth.service';
import { Observable } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-shell',
  standalone: true,
  templateUrl: './app-shell.component.html',
  styleUrls: ['./app-shell.component.scss'],
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatIconModule
  ]
})
export class AppShellComponent {
  user$: Observable<(AppUser & { lastName?: string }) | null>;

  constructor(private auth: AuthService, private router: Router) {
    this.user$ = this.auth.currentUser$ as Observable<(AppUser & { lastName?: string }) | null>;
  }

  logout() {
    this.auth.logout();
    // artık login yerine landing page’e (dashboard) dönüyor
    this.router.navigate(['']);
  }
}
