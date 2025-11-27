// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withHashLocation }     from '@angular/router';  // ← withHashLocation ekledik
import { routes }                              from './app.routes';
import { authInterceptor }                     from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    // router'ı hash‐mode ile ayağa kaldırıyoruz:
    provideRouter(routes, withHashLocation()),

    // HTTP + interceptor
    provideHttpClient(withInterceptors([ authInterceptor ])),
  ],
};
