import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import {
  DoctorService,
  DoctorRequest,
  DoctorResponse,
} from '../services/doctor.service';

@Component({
  selector: 'app-doctor',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './doctor.component.html',
  styleUrls: ['./doctor.component.scss'],
})
export class DoctorComponent implements OnInit {

  /* Form modeli  (id içermez) */
  model: Partial<DoctorRequest> = { firstName: '', lastName: '', department: '' };

  /* Düzenleme modunda seçilen satırın ID’si */
  editId: number | null = null;

  doctors: DoctorResponse[] = [];
  searchText = '';

  busy = false;
  error = '';
  ok = '';

  /* ====== life-cycle ====== */
  constructor(private api: DoctorService) {}
  ngOnInit(): void { this.refresh(); }

  /* ====== list & filter ====== */
  refresh(): void {
    this.api.list().subscribe({
      next: d => this.doctors = d,
      error: () => this.error = 'Liste alınamadı'
    });
  }
  filteredDoctors(): DoctorResponse[] {
    const q = this.searchText.trim().toLowerCase();
    if (!q) return this.doctors;
    return this.doctors.filter(d =>
      (`${d.firstName} ${d.lastName} ${d.department}`).toLowerCase().includes(q)
    );
  }

  /* ====== save / update ====== */
  save(f: NgForm): void {
    if (f.invalid) return;

    this.busy = true; this.error = ''; this.ok = '';

    const dto: DoctorRequest = {
      firstName:  this.model.firstName!.trim(),
      lastName:   this.model.lastName!.trim(),
      department: this.model.department!.trim()
    };

    const obs = this.editId
      ? this.api.update(this.editId, dto)
      : this.api.create(dto);

    obs.subscribe({
      next: () => {
        this.ok = this.editId ? 'Güncellendi' : 'Kaydedildi';
        this.reset(f);        // formu temizle
        this.refresh();       // tabloyu yenile
      },
      error: () => this.error = 'Hata oluştu',
      complete: () => this.busy = false
    });
  }

  /* ====== edit / delete ====== */
  edit(d: DoctorResponse): void {
    this.model  = { firstName: d.firstName, lastName: d.lastName, department: d.department };
    this.editId = d.id;
  }
  remove(id: number): void {
    if (!confirm('Silmek istiyor musun?')) return;
    this.api.remove(id).subscribe(() => this.refresh());
  }

  /* ====== reset form ====== */
  reset(f?: NgForm): void {
    this.model  = { firstName: '', lastName: '', department: '' };
    this.editId = null;
    f?.resetForm(this.model);
    this.error = ''; this.ok = '';
  }
}
