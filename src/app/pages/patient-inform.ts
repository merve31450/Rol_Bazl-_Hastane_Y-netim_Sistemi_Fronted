// src/app/pages/patient-inform.component.ts
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientInformService } from '../services/patient-inform.service';
import {
  PatientInformRequest,
  PatientInformResponse
} from '../models';

@Component({
  selector: 'app-patient-inform',
  standalone: true,
  templateUrl: './patient-inform.component.html',
  styleUrls: ['./patient-inform.component.scss'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class PatientInformComponent implements OnInit {

  /* ───────── DI ───────── */
  private fb  = inject(FormBuilder);
  private api = inject(PatientInformService);

  /* ───────── Rol tespiti ───────── */
  readonly isDoctor = (() => {
    const t = localStorage.getItem('token');
    if (!t) return false;
    try { return JSON.parse(atob(t.split('.')[1])).role === 'DOCTOR'; }
    catch { return false; }
  })();

  /* ───────── UI state ───────── */
  busy  = signal(false);
  error = signal<string | null>(null);
  toast = signal<string | null>(null);
  items = signal<PatientInformResponse[]>([]);
  editId = signal<number | null>(null);

  /* ───────── Form ───────── */
  form = this.fb.group({
    identity    : ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    phone       : [''],
    address     : [''],
    alergy      : [''],
    diases      : [''],
    medicine    : [''],
    medicineTime: [''],
    medicineDate: [''],
    birthDate   : ['']
  });
  submitLabel = computed(() => this.editId() ? 'Güncelle' : 'Kaydet');

  /* ───────── Lifecycle ───────── */
  ngOnInit() {
    this.isDoctor ? this.loadList() : this.loadMine();
  }

  /* ───────── Hastanın kendi kaydı ───────── */
  private loadMine() {
    this.busy.set(true);
    this.api.getMine().subscribe({
      next: r => {
        this.editId.set(r.id);
        this.form.patchValue(r as any);
        this.busy.set(false);
      },
      error: err => {
        this.busy.set(false);              // 🔑 butonu tekrar aç
        if (err.status !== 404) {
          this.error.set(err.error?.message ?? 'Bilgiler alınamadı');
        }
      }
    });
  }

  /* ───────── Doktor listesi ───────── */
  private loadList() {
    this.busy.set(true);
    this.api.list().subscribe({
      next: r => { this.items.set(r); this.busy.set(false); },
      error: e => { this.error.set(e?.error?.message || 'Liste alınamadı'); this.busy.set(false); }
    });
  }

  /* ───────── Kaydet/Güncelle ───────── */
  
  /* ───────── Kaydet/Güncelle ───────── */
save() {
  if (this.form.invalid) { this.form.markAllAsTouched(); return; }

  this.busy.set(true);           // spinner
  this.error.set(null);

  const payload = this.form.value as PatientInformRequest;
  const isEdit  = !!this.editId();

  const req$ = this.isDoctor
    ? (isEdit ? this.api.update(this.editId()!, payload)
              : this.api.create(payload))
    : (isEdit ? this.api.updateMine(payload)
              : this.api.createMine(payload));

  req$.subscribe({
    next: res => {
      this.toast.set(isEdit ? 'Güncellendi' : 'Kaydedildi');
      setTimeout(() => this.toast.set(null), 2500);

      if (this.isDoctor) {
        // doktor listede görsün
        this.resetForm();
        this.loadList();
      } else {
        // hasta formda hemen kendi kaydını görsün
        this.editId.set(res.id);
        this.form.patchValue(res as any);
        this.busy.set(false);
      }
    },
    error: e => {
      this.error.set(e?.error?.message || 'Kaydedilemedi');
      this.busy.set(false);
    }
  });
}



  /* ───────── Satır işlemleri (doktor) ───────── */
  edit(p: PatientInformResponse) {
    if (!this.isDoctor) return;
    this.editId.set(p.id);
    this.form.patchValue(p as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  remove(id: number) {
    if (this.isDoctor) {
      if (!confirm('Silinsin mi?')) return;
      this.busy.set(true);
      this.api.delete(id).subscribe({
        next: () => { this.toast.set('Silindi'); setTimeout(()=>this.toast.set(null),2500); this.loadList(); },
        error: e => { this.error.set(e?.error?.message || 'Silinemedi'); this.busy.set(false); }
      });
    } else {               // hasta kendi kaydını siler
      if (!confirm('Kaydın silinsin mi?')) return;
      this.busy.set(true);
      this.api.deleteMine().subscribe({
        next: () => { this.toast.set('Silindi'); setTimeout(()=>this.toast.set(null),2500); this.resetForm(); },
        error: e => { this.error.set(e?.error?.message || 'Silinemedi'); this.busy.set(false); }
      });
    }
  }

  /* ───────── Yardımcılar ───────── */
  resetForm() {
    this.editId.set(null);
    this.form.reset();
    this.error.set(null);
  }
  get f() { return this.form.controls; }
}
