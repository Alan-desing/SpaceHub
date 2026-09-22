import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { LaunchItem, LaunchStatus } from '../models/launch-item.model';

@Injectable({
  providedIn: 'root'
})
export class LaunchService {
  private initialLaunches: LaunchItem[] = [
    {
      id: 'lh-1',
      missionName: 'Artemis I',
      rocket: 'Space Launch System (SLS)',
      launchDate: '2022-11-16',
      year: 2022,
      status: 'Éxito',
      payload: 'Cápsula Orion Uncrewed',
      launchSite: 'KSC LC-39B'
    },
    {
      id: 'lh-2',
      missionName: 'Europa Clipper',
      rocket: 'Falcon Heavy',
      launchDate: '2024-10-14',
      year: 2024,
      status: 'Éxito',
      payload: 'Sonda Joviana Europa',
      launchSite: 'KSC LC-39A'
    },
    {
      id: 'lh-3',
      missionName: 'Astra Flight Test 3',
      rocket: 'Rocket 3.3',
      launchDate: '2021-08-28',
      year: 2021,
      status: 'Fallido',
      payload: 'Carga de prueba DoD',
      launchSite: 'Kodiak Spaceport'
    },
    {
      id: 'lh-4',
      missionName: 'Crew-7 Dragon',
      rocket: 'Falcon 9 Block 5',
      launchDate: '2023-08-26',
      year: 2023,
      status: 'Éxito',
      payload: 'Tripulación ISS Expedition 69',
      launchSite: 'KSC LC-39A'
    },
    {
      id: 'lh-5',
      missionName: 'Starship Orbital Test 1',
      rocket: 'Starship Super Heavy',
      launchDate: '2023-04-20',
      year: 2023,
      status: 'Abortado',
      payload: 'Prototipo Ship 24',
      launchSite: 'Starbase Boca Chica'
    },
    {
      id: 'lh-6',
      missionName: 'Perseverance Rover',
      rocket: 'Atlas V 541',
      launchDate: '2020-07-30',
      year: 2020,
      status: 'Éxito',
      payload: 'Rover Perseverance + Ingenuity',
      launchSite: 'CCAFS SLC-41'
    },
    {
      id: 'lh-7',
      missionName: 'Vulcan Centaur Maiden',
      rocket: 'Vulcan Centaur',
      launchDate: '2024-01-08',
      year: 2024,
      status: 'Éxito',
      payload: 'Peregrine Lunar Lander',
      launchSite: 'CCAFS SLC-41'
    },
    {
      id: 'lh-8',
      missionName: 'Firefly Alpha FLTA001',
      rocket: 'Firefly Alpha',
      launchDate: '2021-09-02',
      year: 2021,
      status: 'Fallido',
      payload: 'CubeSats educativos',
      launchSite: 'Vandenberg SLC-2W'
    }
  ];

  private launchesSubject = new BehaviorSubject<LaunchItem[]>(this.initialLaunches);

  // Expose search and filter method using RxJS switchMap, combineLatest, map
  getFilteredLaunches(
    searchTerm$: Observable<string>,
    selectedYear$: Observable<number | null>,
    selectedStatus$: Observable<LaunchStatus | 'Todos'>
  ): Observable<LaunchItem[]> {
    return combineLatest([searchTerm$, selectedYear$, selectedStatus$]).pipe(
      switchMap(([term, year, status]) => {
        return this.launchesSubject.asObservable().pipe(
          map(launches => {
            const cleanTerm = term.toLowerCase().trim();
            return launches.filter(item => {
              const matchesTerm = !cleanTerm ||
                item.missionName.toLowerCase().includes(cleanTerm) ||
                item.rocket.toLowerCase().includes(cleanTerm) ||
                item.payload.toLowerCase().includes(cleanTerm) ||
                item.launchSite.toLowerCase().includes(cleanTerm);

              const matchesYear = year === null || item.year === year;
              const matchesStatus = status === 'Todos' || item.status === status;

              return matchesTerm && matchesYear && matchesStatus;
            });
          })
        );
      })
    );
  }

  getAvailableYears(): Observable<number[]> {
    return this.launchesSubject.pipe(
      map(launches => {
        const years = Array.from(new Set(launches.map(l => l.year)));
        return years.sort((a, b) => b - a);
      })
    );
  }
}
