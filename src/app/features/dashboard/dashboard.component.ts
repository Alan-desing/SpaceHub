import { Component, ElementRef, OnInit, AfterViewInit, ViewChild, OnDestroy } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

import { MissionService } from '../../core/services/mission.service';
import { AlertService } from '../../core/services/alert.service';
import { Mission } from '../../core/models/mission.model';
import { Alert } from '../../core/models/alert.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  missions$: Observable<Mission[]>;
  alerts$: Observable<Alert[]>;

  activeCount$: Observable<number>;
  completedCount$: Observable<number>;
  failedCount$: Observable<number>;
  totalCount$: Observable<number>;

  private chart?: Chart;
  private sub = new Subscription();

  constructor(
    private missionService: MissionService,
    private alertService: AlertService
  ) {
    this.missions$ = this.missionService.getMissions();
    this.alerts$ = this.alertService.allAlerts$;

    // RxJS map operator to extract counts for S1
    this.totalCount$ = this.missions$.pipe(map(m => m.length));
    this.activeCount$ = this.missions$.pipe(map(m => m.filter(x => x.status === 'Activa').length));
    this.completedCount$ = this.missions$.pipe(map(m => m.filter(x => x.status === 'Completada').length));
    this.failedCount$ = this.missions$.pipe(map(m => m.filter(x => x.status === 'Fallida').length));
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    // Subscribe to missions stream to update Chart.js dynamically
    this.sub.add(
      this.missions$.subscribe(missions => {
        this.renderChart(missions);
      })
    );
  }

  private renderChart(missions: Mission[]): void {
    if (!this.chartCanvas) return;

    const active = missions.filter(m => m.status === 'Activa').length;
    const completed = missions.filter(m => m.status === 'Completada').length;
    const failed = missions.filter(m => m.status === 'Fallida').length;

    if (this.chart) {
      this.chart.destroy();
    }

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Activas', 'Completadas', 'Fallidas'],
        datasets: [{
          data: [active, completed, failed],
          backgroundColor: [
            '#00f2fe', // Cyan for Active
            '#00e676', // Green for Completed
            '#ff1744'  // Red for Failed
          ],
          borderColor: '#131b2a',
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#e2e8f0',
              font: { family: 'Roboto, sans-serif', size: 13 }
            }
          },
          tooltip: {
            backgroundColor: '#1c2541',
            titleColor: '#00f2fe',
            bodyColor: '#ffffff'
          }
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    if (this.chart) {
      this.chart.destroy();
    }
  }
}
