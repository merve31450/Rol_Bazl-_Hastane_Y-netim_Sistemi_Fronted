/* src/app/patients/patients.component.ts */
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe }    from '@angular/common';
import { FormsModule, NgForm }       from '@angular/forms';
import { jwtDecode }                 from 'jwt-decode';
import { switchMap }                 from 'rxjs';

import {
  AppointmentsService,
  AppointmentRequest,
  AppointmentResponse
} from '../services/appointments.service';

import {
  DoctorService,
  DoctorResponse
} from '../services/doctor.service';

import { PatientFormRequest } from '../models/patient-form-request';

@Component({
  standalone : true,
  selector   : 'app-patients',
  imports    : [CommonModule, FormsModule, DatePipe],
  templateUrl: './patients.component.html',
  styleUrls  : ['./patients.component.scss']
})
export class PatientsComponent implements OnInit {

  /* ---------- Form Model ---------- */
  model: Partial<PatientFormRequest> & {
    doctorId?: number;
    appointmentDate?: string;
    appointmentTime?: string;
  } = {};

  /* ---------- UI State ---------- */
  doctors: DoctorResponse[]      = [];
  doctorQuery: string | null = '';              // 🛈 null gelebilir
  appts : AppointmentResponse[]  = [];

  busy   = false;
  ok     = '';
  error  = '';
  readonly today = new Date().toISOString().split('T')[0];

  /* ---------- DI ---------- */
  private doctorApi = inject(DoctorService);
  private apptApi   = inject(AppointmentsService);

  /* ---------- INIT ---------- */
  ngOnInit(): void {
    /* 1) Token’dan ad & soyad */
    const raw = localStorage.getItem('token');
    if (raw) {
      try {
        const { firstName, lastName } = jwtDecode<any>(raw);
        Object.assign(this.model, { firstName, lastName });
      } catch { /* token bozuksa yut */ }
    }

    /* 2) Doktor listesi */
    this.doctorApi.list().subscribe({
      next  : d  => (this.doctors = d),
      error : () => (this.error = 'Doktorlar yüklenemedi')
    });

    /* 3) Randevu listesi */
    this.loadAppointments();
  }

  /* ---------- Listeyi yenile ---------- */
  loadAppointments(): void {
    this.apptApi.mine().subscribe({
      next  : (a: AppointmentResponse[]) => (this.appts = a),
      error : () => (this.error = 'Randevular yüklenemedi')
    });
  }

  /* ---------- Filtreli doktor listesi ---------- */
  get filteredDoctors(): DoctorResponse[] {
    const q = (this.doctorQuery ?? '').trim().toLowerCase();   // ✅ null-safe
    return q
      ? this.doctors.filter(d =>
          `${d.firstName} ${d.lastName} ${d.department}`.toLowerCase().includes(q))
      : this.doctors;
  }

  /* ---------- Kaydet ---------- */
  save(f: NgForm): void {
    if (f.invalid) return;
    this.busy = true; this.ok = ''; this.error = '';

    const dto: AppointmentRequest = {
      doctorId: +this.model.doctorId!,
      date    : this.model.appointmentDate!,
      time    : this.model.appointmentTime!
    };

    this.apptApi.create(dto).subscribe({
      next: () => {
        this.ok = '✔ Randevu oluşturuldu';
        this.reset(f);
        this.loadAppointments();
      },
      error: (e: any) =>
        this.error = e?.error?.message ?? 'Randevu oluşturulamadı',
      complete: () => (this.busy = false)
    });
  }

  /* ---------- Sil (sadece PENDING) ---------- */
  /* ---------- Sil (her zaman görünsün; FINAL disable) ---------- */
onDelete(a: AppointmentResponse): void {
  const msg =
    a.status === 'FINAL'
    ? 'Bu randevu FINAL durumda; silmeye izin yok.'
    : `Bu randevuyu silmek istiyor musun?\n\n${a.date} ${a.time} — ${a.doctorFullName}`;

  if (a.status !== 'FINAL' && !confirm(msg)) return;

  if (a.status === 'FINAL') {
    this.error = 'Final randevular silinemez.';
    return;
  }

  this.busy = true; this.ok = ''; this.error = '';
  this.apptApi.delete(a.id)
    .pipe(switchMap(() => this.apptApi.mine()))
    .subscribe({
      next: (list) => {
        this.appts = list;
        this.ok = '✔ Randevu silindi';
      },
      error: (e: any) => {
        // Backend’ten gelen anlamlı mesajı göster (403/400 vs.)
        this.error = e?.error?.message || 'Silme işlemi başarısız';
      },
      complete: () => this.busy = false
    });
}


  /* ---------- Reset ---------- */
  reset(f: NgForm): void {
    const { firstName, lastName } = this.model;
    this.model = { firstName, lastName };
    f.resetForm(this.model);
    this.error = '';
  }

  /* ---------- Rozet rengi ---------- */
  badge(status: AppointmentResponse['status']) {
    return {
      pending  : status === 'PENDING',
      approved : status === 'APPROVED',
      declined : status === 'DECLINED',
      final    : status === 'FINAL'
    };
  }
}
