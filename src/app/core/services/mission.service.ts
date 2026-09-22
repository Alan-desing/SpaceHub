import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Mission, MissionStatus } from '../models/mission.model';

@Injectable({
  providedIn: 'root'
})
export class MissionService {
  private initialMissions: Mission[] = [
    {
      id: 'm-101',
      name: 'Artemis II',
      code: 'ART-02',
      status: 'Activa',
      progress: 68,
      launchDate: '2026-03-15',
      crewCount: 4,
      orbitType: 'Órbita Lunar Trans-Tierra',
      description: 'Misión tripulada de sobrevuelo lunar para validar sistemas de soporte vital Orion.'
    },
    {
      id: 'm-102',
      name: 'Europa Clipper',
      code: 'EC-01',
      status: 'Activa',
      progress: 42,
      launchDate: '2024-10-14',
      crewCount: 0,
      orbitType: 'Heliocéntrica Jupiter Transfer',
      description: 'Investigación de la habitabilidad de Europa, la luna helada de Júpiter.'
    },
    {
      id: 'm-103',
      name: 'James Webb Sentinel II',
      code: 'JWST-S2',
      status: 'Completada',
      progress: 100,
      launchDate: '2023-08-20',
      crewCount: 0,
      orbitType: 'Lagrange L2',
      description: 'Despliegue y calibración del segundo conjunto de espejos para observación profunda.'
    },
    {
      id: 'm-104',
      name: 'Mars Sample Return',
      code: 'MSR-04',
      status: 'Activa',
      progress: 25,
      launchDate: '2026-01-10',
      crewCount: 0,
      orbitType: 'Transferencia Marte',
      description: 'Recolección y retorno a la Tierra de muestras de roca recolectadas por Perseverance.'
    },
    {
      id: 'm-105',
      name: 'Astra-V Test Flight',
      code: 'AST-V',
      status: 'Fallida',
      progress: 15,
      launchDate: '2025-05-18',
      crewCount: 0,
      orbitType: 'Órbita Baja Terrestre (LEO)',
      description: 'Prueba orbital de propulsión de metano. Pérdida de empuje en la segunda etapa.'
    }
  ];

  private missionsSubject = new BehaviorSubject<Mission[]>(this.initialMissions);
  missions$: Observable<Mission[]> = this.missionsSubject.asObservable();

  getMissions(): Observable<Mission[]> {
    return this.missions$;
  }

  getMissionById(id: string): Observable<Mission | undefined> {
    return this.missions$.pipe(
      map(missions => missions.find(m => m.id === id))
    );
  }

  addMission(missionData: Omit<Mission, 'id'>): void {
    const newMission: Mission = {
      ...missionData,
      id: 'm-' + Date.now()
    };
    const current = this.missionsSubject.getValue();
    this.missionsSubject.next([newMission, ...current]);
  }

  updateMission(id: string, updatedFields: Partial<Mission>): void {
    const current = this.missionsSubject.getValue();
    const updated = current.map(m => (m.id === id ? { ...m, ...updatedFields } : m));
    this.missionsSubject.next(updated);
  }

  deleteMission(id: string): void {
    const current = this.missionsSubject.getValue();
    const filtered = current.filter(m => m.id !== id);
    this.missionsSubject.next(filtered);
  }
}
