import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { LaunchService } from '../../core/services/launch.service';
import { LaunchItem, LaunchStatus } from '../../core/models/launch-item.model';

@Component({
  selector: 'app-launch-history',
  templateUrl: './launch-history.component.html',
  styleUrl: './launch-history.component.scss'
})
export class LaunchHistoryComponent implements OnInit {
  searchTerm$ = new BehaviorSubject<string>('');
  selectedYear$ = new BehaviorSubject<number | null>(null);
  selectedStatus$ = new BehaviorSubject<LaunchStatus | 'Todos'>('Todos');

  filteredLaunches$: Observable<LaunchItem[]>;
  availableYears$: Observable<number[]>;

  displayedColumns: string[] = ['launchDate', 'missionName', 'rocket', 'payload', 'launchSite', 'status'];
  statuses: (LaunchStatus | 'Todos')[] = ['Todos', 'Éxito', 'Fallido', 'Abortado'];

  constructor(private launchService: LaunchService) {
    this.filteredLaunches$ = this.launchService.getFilteredLaunches(
      this.searchTerm$.asObservable(),
      this.selectedYear$.asObservable(),
      this.selectedStatus$.asObservable()
    );
    this.availableYears$ = this.launchService.getAvailableYears();
  }

  ngOnInit(): void {}

  onSearchChange(value: string): void {
    this.searchTerm$.next(value);
  }

  onYearChange(year: number | null): void {
    this.selectedYear$.next(year);
  }

  onStatusChange(status: LaunchStatus | 'Todos'): void {
    this.selectedStatus$.next(status);
  }

  resetFilters(): void {
    this.searchTerm$.next('');
    this.selectedYear$.next(null);
    this.selectedStatus$.next('Todos');
  }
}
