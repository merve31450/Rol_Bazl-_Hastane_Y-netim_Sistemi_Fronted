
// src/app/guards/role.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService, Role } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    if (!this.auth.token) {            // giriş yapılmamış
      this.router.navigate(['login']);
      return false;
    }

    const allowed: Role[] = route.data['roles'] || [];
    if (allowed.length === 0 || allowed.includes(this.auth.role as Role)) {
      return true;                     // rol uyuyor → geç
    }

    // rol uyumsuz → panele geri yolla
    this.router.navigate(['/panel/dashboard']);
    return false;
  }
}
