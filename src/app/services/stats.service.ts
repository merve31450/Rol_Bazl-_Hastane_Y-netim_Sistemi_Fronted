import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { DoctorResponse } from './doctor.service';

export interface MetricsResponse {
  doctorsCount:     number;
  todayNewDoctors:  number;
  recentDoctors:    DoctorResponse[];
}

@Injectable({ providedIn: 'root' })
export class StatsService {
  private base = `${environment.apiUrl}/metrics`;
  constructor(private http: HttpClient) {}

  get(): Observable<MetricsResponse> { return this.http.get<MetricsResponse>(this.base); }
}
