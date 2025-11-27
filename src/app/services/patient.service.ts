// src/app/services/patient.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PatientRequest {
  firstName: string;
  lastName:  string;
  appointmentDate: string; 
  appointmentTime: string; 
  doctorFullName: string;  
}

@Injectable({ providedIn: 'root' })
export class PatientService {
  private base = `${environment.apiUrl}/patients`;
  constructor(private http: HttpClient) {}

  create(req: PatientRequest): Observable<void> { return this.http.post<void>(this.base, req); }
  list()  : Observable<any[]>                   { return this.http.get<any[]>(this.base); }
}
