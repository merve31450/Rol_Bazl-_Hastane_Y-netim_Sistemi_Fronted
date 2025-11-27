import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import {
  AppointmentsService,
  AppointmentRequest,          
  AppointmentResponse,
  Status
} from '../services/appointments.service';
import { AuthService } from '../services/auth.service';

@Component({
  standalone : true,
  selector   : 'app-appointments',
  templateUrl: './appointments.component.html',
  styleUrls  : ['./appointments.component.scss'],
  imports    : [CommonModule, DatePipe]
})
export class AppointmentsComponent implements OnInit {

  rows: AppointmentResponse[] = [];
  busy   = false;
  error  = '';
  success = '';                         

  get isDoctor() { return this.auth.role === 'DOCTOR'; }

  constructor(private api: AppointmentsService,
              private auth: AuthService) {}

  ngOnInit() { this.refresh(); }

  refresh() {
    this.busy = true;
    this.api.mine().subscribe({
      next : r => { this.rows = r; this.busy = false; },
      error: e => { this.error = e?.error?.message ?? 'Hata'; this.busy = false; }
    });
  }

  /* Hasta – yeni randevu */
  create(body: AppointmentRequest){
    this.busy = true;
    this.api.create(body).subscribe({
      next : () => {
        this.success = 'Randevu başarıyla oluşturuldu ';   
        this.error   = '';
        this.refresh();
        setTimeout(() => this.success = '', 4000);          // 4 sn sonra kaybolur
      },
      error: e => {
        this.error   = e?.error?.message ?? 'Hata';
        this.success = '';
        this.busy = false;
      }
    });
  }

  approve (id:number){ this.api.approve(id ).subscribe(() => this.refresh()); }
  decline (id:number){ this.api.decline(id ).subscribe(() => this.refresh()); }
  delete  (id:number){
    if (!confirm('Silinsin mi?')) return;
    this.api.delete(id).subscribe(() => this.refresh());
  }

  label(s: Status){
    return ({PENDING:'Bekliyor', APPROVED:'Onaylı', DECLINED:'Red', FINAL:'Final'} as const)[s];
  }
}
