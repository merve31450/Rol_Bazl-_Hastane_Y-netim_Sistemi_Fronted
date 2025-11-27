import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PatientInformRequest, PatientInformResponse } from '../models';


@Injectable({ providedIn: 'root' })
export class PatientInformService {
private base = `${environment.apiUrl}/patient-inform`;


constructor(private http: HttpClient) {}


/* Doktor */
list(): Observable<PatientInformResponse[]> { return this.http.get<PatientInformResponse[]>(this.base); }
get(id:number): Observable<PatientInformResponse> { return this.http.get<PatientInformResponse>(`${this.base}/${id}`); }
create(r:PatientInformRequest){ return this.http.post<PatientInformResponse>(this.base,r); }
update(id:number,r:PatientInformRequest){ return this.http.put<PatientInformResponse>(`${this.base}/${id}`,r); }
delete(id:number){ return this.http.delete<void>(`${this.base}/${id}`); }


/* Hasta */
getMine() { return this.http.get<PatientInformResponse>(`${this.base}/me`); }
createMine(r:PatientInformRequest){return this.http.post<PatientInformResponse>(`${this.base}/me`,r);}
updateMine(r:PatientInformRequest){return this.http.put<PatientInformResponse>(`${this.base}/me`,r);}
deleteMine() { return this.http.delete<void>(`${this.base}/me`); }
}