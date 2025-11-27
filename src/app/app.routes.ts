// src/app/app.routes.ts
import { Routes } from '@angular/router';

/* Stand-alone Pages */
import { DashboardComponent }             from './pages/dashboard.component';
import { LoginComponent }                 from './pages/login.component';
import { RegisterComponent }              from './pages/register.component';
import { DoctorProfileComponent }         from './pages/doctor-profile.component';
import { AppointmentsComponent }          from './pages/appointments.component';
import { PatientInformComponent }         from './pages/patient-inform';
import { PatientsComponent }              from './pages/patients.component';
import { DoctorAppointmentsComponent }    from './pages/doctor-appoinments.component';
import { DoctorPrescriptionsComponent }   from './pages/doctor-prescriptions.component';
import { DoctorComponent }                from './pages/doctor.component';
import { RedirectByRoleComponent }        from './pages/redirect-by-role.component';

/* Layout */
import { AppShellComponent }              from './layout/app-shell.component';

/* Guards */
import { authGuard }                      from './auth.guard';
import { RoleGuard }                      from './pages/role.guard';

export const routes: Routes = [
  // 🔓 Herkese açık sayfalar
  { path: '',         component: DashboardComponent },
  { path: 'login',    component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // 👨‍⚕️ Doktor ilk kayıt sonrası profil tamamlama
  {
    path: 'doctor-profile',
    component: DoctorProfileComponent,
    canActivate: [authGuard, RoleGuard],
    data: { role: 'DOCTOR' }
  },

  // 🔐 Giriş yapılmış kullanıcıların paneli
  {
    path: 'panel',
    component: AppShellComponent,
    canActivate: [authGuard],
    children: [
      // 🧠 Role göre otomatik yönlendirme
      { path: '', component: RedirectByRoleComponent },

      // 🎯 Ortak dashboard (istersen kaldırılabilir artık)
      { path: 'dashboard', component: DashboardComponent },

      // 👩‍🦰 Hasta yolları
      { path: 'appointments',   component: AppointmentsComponent,   canActivate: [RoleGuard], data: { role: 'PATIENT' } },
      { path: 'patient-info',   component: PatientInformComponent,  canActivate: [RoleGuard], data: { role: 'PATIENT' } },
      { path: 'patient',        component: PatientsComponent,       canActivate: [RoleGuard], data: { role: 'PATIENT' } },

      // 👨‍⚕️ Doktor yolları
      {
        path: 'doctor',
        canActivate: [RoleGuard],
        data: { role: 'DOCTOR' },
        children: [
          { path: 'appointments',  component: DoctorAppointmentsComponent },
          { path: 'prescriptions', component: DoctorPrescriptionsComponent },
          { path: 'patients',      component: DoctorComponent }
        ]
      }
    ]
  },

  // ❗ Bilinmeyen yol varsa ana sayfaya at
  { path: '**', redirectTo: '' }
];
