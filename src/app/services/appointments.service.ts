import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
export interface AppointmentRequest {
  doctorId: number;
  date:     string;   // 2025-09-15
  time:     string;   // 14:30
}

export type Status = 'PENDING' | 'APPROVED' | 'DECLINED' | 'FINAL';

export interface AppointmentResponse {
  id: number;
  patientId: number;
  patientFullName: string;
  doctorId: number;
  doctorFullName: string;
  date: string;
  time: string;
  status: Status;
}

@Injectable({ providedIn: 'root' })
export class AppointmentsService {

  private base = `${environment.apiUrl}/appointments`;
  constructor(private http: HttpClient) {}

  /* Ortak – login kullanıcısına göre randevularım  */
  mine(): Observable<AppointmentResponse[]> {
    return this.http.get<AppointmentResponse[]>(`${this.base}/mine`);
  }

  /* Hasta – yeni randevu */
  create(body: AppointmentRequest) {
    return this.http.post<AppointmentResponse>(this.base, body);
  }

  /* Ortak – sil (BE yalnız PENDING için izinli) */
  delete(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }

  /* Doktor – durum değiştir */
  approve(id: number) { return this.http.put(`${this.base}/${id}/approve`, {}); }
  decline(id: number) { return this.http.put(`${this.base}/${id}/decline`,  {}); }
}
