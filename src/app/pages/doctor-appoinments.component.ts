import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe, NgFor, NgIf } from '@angular/common';
import { AppointmentsService, AppointmentResponse } from '../services/appointments.service';

@Component({
  standalone:true,
  selector:'app-doctor-appointments',
  imports:[CommonModule,DatePipe,NgFor,NgIf],
  templateUrl:'./doctor-appoinments.html',
  styleUrls  : ['./appointments.component.scss'],
})
export class DoctorAppointmentsComponent implements OnInit {

  rows: AppointmentResponse[] = [];
  busy=false; err='';

  private api = inject(AppointmentsService);

  ngOnInit(){ this.refresh(); }

  refresh(){
    this.busy=true;
    this.api.mine().subscribe({
      next:r=>this.rows=r,
      error:e=>this.err=e?.error?.message??'Liste alınamadı',
      complete:()=>this.busy=false
    });
  }

  approve(id:number){ this.api.approve(id).subscribe(()=>this.updateRow(id,'APPROVED')); }
  decline(id:number){ this.api.decline(id).subscribe(()=>this.updateRow(id,'DECLINED')); }
  delete (id:number){
    if(!confirm('Silinsin mi?')) return;
    this.api.delete(id).subscribe(()=>this.rows=this.rows.filter(r=>r.id!==id));
  }

  private updateRow(id:number, st:'APPROVED'|'DECLINED'){
    this.rows = this.rows.map(r => r.id===id ? {...r, status:st}: r);
  }

  label = (s:AppointmentResponse['status']) =>
    ({PENDING:'Bekliyor',APPROVED:'Onay',DECLINED:'Red',FINAL:'Final'} as const)[s];
}
