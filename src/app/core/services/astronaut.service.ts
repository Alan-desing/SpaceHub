import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { Astronaut } from '../models/astronaut.model';

@Injectable({
  providedIn: 'root'
})
export class AstronautService {
  private initialAstronauts: Astronaut[] = [
    {
      id: 'ast-1',
      name: 'Dr. Reid Wiseman',
      role: 'Comandante de Misión',
      missionName: 'Artemis II',
      healthStatus: 'Óptimo',
      heartRate: 72,
      oxygenLevel: 98
    },
    {
      id: 'ast-2',
      name: 'Victor Glover',
      role: 'Piloto de Módulo Orion',
      missionName: 'Artemis II',
      healthStatus: 'Óptimo',
      heartRate: 68,
      oxygenLevel: 99
    },
    {
      id: 'ast-3',
      name: 'Christina Koch',
      role: 'Especialista de Misión',
      missionName: 'Artemis II',
      healthStatus: 'Estable',
      heartRate: 85,
      oxygenLevel: 96
    },
    {
      id: 'ast-4',
      name: 'Jeremy Hansen',
      role: 'Especialista de Vuelo CSA',
      missionName: 'Artemis II',
      healthStatus: 'Óptimo',
      heartRate: 74,
      oxygenLevel: 98
    },
    {
      id: 'ast-5',
      name: 'Dr. Samantha Cristoforetti',
      role: 'Ingeniera de Vuelo',
      missionName: 'Estación Espacial Internacional',
      healthStatus: 'Estable',
      heartRate: 78,
      oxygenLevel: 97
    }
  ];

  private astronautsSubject = new BehaviorSubject<Astronaut[]>(this.initialAstronauts);
  astronauts$: Observable<Astronaut[]> = this.astronautsSubject.asObservable();

  constructor() {
    // Real-time telemetry simulation using RxJS interval
    interval(3500).subscribe(() => {
      this.simulateTelemetry();
    });
  }

  getAstronauts(): Observable<Astronaut[]> {
    return this.astronauts$;
  }

  private simulateTelemetry(): void {
    const current = this.astronautsSubject.getValue();
    const updated = current.map(ast => {
      const deltaHr = Math.floor(Math.random() * 5) - 2; // -2 to +2
      const deltaO2 = (Math.random() > 0.7) ? (Math.floor(Math.random() * 3) - 1) : 0;

      const newHr = Math.max(55, Math.min(125, ast.heartRate + deltaHr));
      const newO2 = Math.max(90, Math.min(100, ast.oxygenLevel + deltaO2));

      let health = ast.healthStatus;
      if (newO2 < 93 || newHr > 110) {
        health = 'Crítico';
      } else if (newO2 < 96 || newHr > 90) {
        health = 'Estable';
      } else {
        health = 'Óptimo';
      }

      return {
        ...ast,
        heartRate: newHr,
        oxygenLevel: newO2,
        healthStatus: health
      };
    });

    this.astronautsSubject.next(updated);
  }
}
