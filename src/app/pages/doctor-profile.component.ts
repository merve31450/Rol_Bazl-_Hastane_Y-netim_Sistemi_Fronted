import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { DoctorService } from '../services/doctor.service';
import { Router } from '@angular/router';
@Component({
  standalone: true,
  selector: 'app-doctor-profile',
  templateUrl: './doctor-profile.component.html',
  imports: [FormsModule, NgIf],
})
export class DoctorProfileComponent {
  department = '';
  busy = false; ok = ''; err = '';

  constructor(private doctorApi: DoctorService, private router: Router) {}

  save() {
    if (!this.department.trim()) { this.err = 'Branş gerekli'; return; }
    this.busy = true;
    this.doctorApi.create({        // sadece department gönderiyoruz
      firstName: '', lastName: '', department: this.department.trim()
    }).subscribe({
      next: () => { this.ok = 'Profil tamamlandı'; this.router.navigate(['/']); },
      error: () => this.err = 'Kaydedilemedi',
      complete: () => this.busy = false
    });
  }
}
