// src/app/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService, Role } from './services/auth.service';

/**
 * Tek guard – hem oturum hem rol kontrolü
 */
export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth   = inject(AuthService);
  const router = inject(Router);

  /* 1) Giriş yapılmış mı? */
  if (!auth.token) return router.parseUrl('/login');

  /* 2) Route rol kısıtı var mı? */
  const need: Role[] = route.data?.['roles'] || [];
  if (need.length === 0) return true;         // serbest yol

  /* 3) Rol uyuyor mu? */
  if (need.includes(auth.role as Role)) return true;

  /* 4) Uymuyorsa panele yönlendir (veya /login) */
  return router.parseUrl('/panel/dashboard');
};
