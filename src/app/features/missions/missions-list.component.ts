import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MissionService } from '../../core/services/mission.service';
import { Mission } from '../../core/models/mission.model';
import { MissionFormDialogComponent } from './mission-form-dialog.component';

@Component({
  selector: 'app-missions-list',
  templateUrl: './missions-list.component.html',
  styleUrl: './missions-list.component.scss'
})
export class MissionsListComponent implements OnInit {
  missions$: Observable<Mission[]>;
  displayedColumns: string[] = ['code', 'name', 'status', 'progress', 'crewCount', 'launchDate', 'actions'];

  constructor(
    private missionService: MissionService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.missions$ = this.missionService.getMissions();
  }

  ngOnInit(): void {}

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(MissionFormDialogComponent, {
      width: '560px',
      data: null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.missionService.addMission(result);
        this.snackBar.open('Misión creada exitosamente', 'OK', { duration: 3000 });
      }
    });
  }

  openEditDialog(mission: Mission): void {
    const dialogRef = this.dialog.open(MissionFormDialogComponent, {
      width: '560px',
      data: mission
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.missionService.updateMission(mission.id, result);
        this.snackBar.open('Misión actualizada correctamente', 'OK', { duration: 3000 });
      }
    });
  }

  deleteMission(mission: Mission): void {
    if (confirm(`¿Estás seguro de eliminar la misión ${mission.name}?`)) {
      this.missionService.deleteMission(mission.id);
      this.snackBar.open(`Misión ${mission.name} eliminada`, 'OK', { duration: 3000 });
    }
  }
}
