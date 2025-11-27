// src/app/pages/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StatsService, MetricsResponse } from '../services/stats.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    NgIf,
    NgFor,
    RouterModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  m: MetricsResponse | null = null;
  loading = false;
  error = '';

  constructor(private stats: StatsService) {}

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.loading = true;
    this.stats.get().subscribe({
      next: data => {
        this.m = data;
        this.loading = false;
      },
      error: e => {
        this.error = e.message ?? 'Hata oluştu';
        this.loading = false;
      }
    });
  }
}
