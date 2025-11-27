/* src/app/pages/doctor-prescriptions.component.ts */
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule }              from '@angular/common';
import { FormsModule, NgForm }       from '@angular/forms';
import { saveAs }                    from 'file-saver';

import { DoctorService, PatientBrief } from '../services/doctor.service';
import { PrescriptionService,
         PrescriptionRequest }         from '../services/prescription.service';

@Component({
  standalone : true,
  selector   : 'app-doctor-prescriptions',
  templateUrl: './doctor-prescriptions.component.html',
  styleUrls  : ['./doctor-prescriptions.component.scss'],
  imports    : [CommonModule, FormsModule]
})
export class DoctorPrescriptionsComponent implements OnInit {

  /* ---------- Form Model ---------- */
  model: Partial<PrescriptionRequest> = {
    patientId: undefined,
    content  : ''
  };

  /* ---------- UI State ---------- */
  patients: PatientBrief[] = [];
  busy = false;
  ok   = '';
  error = '';

  /* ---------- DI ---------- */
  private doctorApi = inject(DoctorService);
  private rxApi     = inject(PrescriptionService);

  /* ---------- INIT ---------- */
  ngOnInit(): void {
    this.doctorApi.listPatients().subscribe({
      next : list => {
        this.patients = list.sort(
          (a, b) =>
            (a.firstName + ' ' + a.lastName).localeCompare(b.firstName + ' ' + b.lastName)
        );
      },
      error: () => this.error = 'Hasta listesi getirilemedi'
    });
  }

  /* ---------- Kaydet ---------- */
  save(f: NgForm): void {
    if (f.invalid) { return; }

    this.busy = true; this.ok = ''; this.error = '';

    this.rxApi.create(this.model as PrescriptionRequest).subscribe({
      next: r => {
        this.ok = 'Reçete kaydedildi – PDF indiriliyor';
        this.rxApi.pdf(r.id).subscribe(blob =>
          saveAs(blob, `recete_${r.patientFullName}.pdf`)
        );
        f.resetForm({});
        this.model = { patientId: undefined, content: '' };
      },
      error: e => this.error = e?.error?.message ?? 'Reçete kaydedilemedi',
      complete: () => this.busy = false
    });
  }
}
