/* src/app/services/doctor.service.ts */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable }  from 'rxjs';
import { environment } from '../../environments/environment';

/* ---- DTO'lar ---- */
export interface DoctorRequest {
  firstName:  string;
  lastName:   string;
  department: string;
}
export interface DoctorResponse extends DoctorRequest {
  id:     number;
  userId: number;
}

/* Doktorun hastaları (yalnızca id + ad-soyad) */
export interface PatientBrief {
  id:        number;
  firstName: string;
  lastName:  string;
}

@Injectable({ providedIn: 'root' })
export class DoctorService {
  private base = `${environment.apiUrl}/doctors`;

  constructor(private http: HttpClient) {}

  /* ── Doktor CRUD ── */
  list()                    { return this.http.get<DoctorResponse[]>(this.base); }
  create(dto: DoctorRequest){ return this.http.post<DoctorResponse>(this.base, dto); }
  update(id: number, dto: DoctorRequest) {
    return this.http.put<DoctorResponse>(`${this.base}/${id}`, dto);
  }
  remove(id: number)        { return this.http.delete<void>(`${this.base}/${id}`); }

  /* ── Doktora ait hastalar ──
     Back-end’de /api/doctors/me/patients (veya id tabanlı) öngörülmüştü. */
  listPatients(): Observable<PatientBrief[]> {
    return this.http.get<PatientBrief[]>(`${this.base}/me/patients`);
    // Eğer id tabanlıysa: `${this.base}/${doctorId}/patients`
  }
}

