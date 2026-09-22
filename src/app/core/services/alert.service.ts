import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject, Observable } from 'rxjs';
import { Alert } from '../models/alert.model';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private alertSubject = new Subject<Alert>();
  alerts$ = this.alertSubject.asObservable();

  private allAlertsSubject = new BehaviorSubject<Alert[]>([
    {
      id: 'alt-1',
      title: 'Monitoreo de Telemetría Ok',
      message: 'Conexión estable con Estación Espacial Internacional.',
      severity: 'info',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      read: true
    },
    {
      id: 'alt-2',
      title: 'Elevación de Temperatura en Carga Útil',
      message: 'Misión Artemis II reporta incremento de +2.4°C en panel térmico.',
      severity: 'warning',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      read: false,
      missionName: 'Artemis II'
    }
  ]);
  allAlerts$: Observable<Alert[]> = this.allAlertsSubject.asObservable();

  emitAlert(alertData: Omit<Alert, 'id' | 'timestamp'>): void {
    const newAlert: Alert = {
      ...alertData,
      id: 'alt-' + Date.now(),
      timestamp: new Date(),
      read: false
    };

    // Emit live event through Subject as requested by S6
    this.alertSubject.next(newAlert);

    // Keep history
    const current = this.allAlertsSubject.getValue();
    this.allAlertsSubject.next([newAlert, ...current]);
  }

  markAllAsRead(): void {
    const updated = this.allAlertsSubject.getValue().map(a => ({ ...a, read: true }));
    this.allAlertsSubject.next(updated);
  }
}
