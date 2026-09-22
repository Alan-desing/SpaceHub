import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AlertService } from '../../../core/services/alert.service';
import { Alert } from '../../../core/models/alert.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  @Output() toggleSidenav = new EventEmitter<void>();

  unreadAlertsCount$: Observable<number>;

  constructor(
    private alertService: AlertService,
    private snackBar: MatSnackBar
  ) {
    this.unreadAlertsCount$ = this.alertService.allAlerts$.pipe(
      map((alerts: Alert[]) => alerts.filter(a => !a.read).length)
    );
  }

  ngOnInit(): void {
    // Listen to live alerts emitted via Subject (Requirement S6)
    this.alertService.alerts$.subscribe((newAlert: Alert) => {
      this.snackBar.open(`[${newAlert.severity.toUpperCase()}] ${newAlert.title}: ${newAlert.message}`, 'Cerrar', {
        duration: 5000,
        panelClass: [`snack-${newAlert.severity}`]
      });
    });
  }

  triggerSimulatedAlert(): void {
    const severities: ('info' | 'warning' | 'critical')[] = ['info', 'warning', 'critical'];
    const randomSev = severities[Math.floor(Math.random() * severities.length)];

    const sampleAlerts = [
      { title: 'Presión en Módulo Orion', message: 'Caída de presión de 0.2 kPa detectada en escotilla.' },
      { title: 'Temperatura Radiador', message: 'Sensor T-4 reporta 42°C (Límite operacional 45°C).' },
      { title: 'Batería Auxiliar ISS', message: 'Ciclo de recarga completado en panel solar babor.' },
      { title: 'Pérdida de Enlace Directo', message: 'Conmutando a antena de respaldo TDRS-12.' }
    ];
    const picked = sampleAlerts[Math.floor(Math.random() * sampleAlerts.length)];

    this.alertService.emitAlert({
      title: picked.title,
      message: picked.message,
      severity: randomSev,
      missionName: 'Artemis II'
    });
  }

  onToggleSidenav(): void {
    this.toggleSidenav.emit();
  }
}
