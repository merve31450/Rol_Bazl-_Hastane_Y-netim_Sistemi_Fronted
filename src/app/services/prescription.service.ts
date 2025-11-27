
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface PrescriptionRequest {
  patientId: number;
  content:   string;
}

@Injectable({ providedIn: 'root' })
export class PrescriptionService {
  private base = `${environment.apiUrl}/prescriptions`;
  constructor(private http: HttpClient) {}

  create(body: PrescriptionRequest) {
    return this.http.post<any>(this.base, body);           // JSON cevap
  }

  pdf(id: number) {                                        // PDF blob
    return this.http.get(`${this.base}/${id}/pdf`,
      { responseType: 'blob' });
  }
}
