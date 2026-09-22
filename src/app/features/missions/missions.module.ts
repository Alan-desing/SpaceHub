import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { MissionsRoutingModule } from './missions-routing.module';
import { MissionsListComponent } from './missions-list.component';
import { MissionFormDialogComponent } from './mission-form-dialog.component';

@NgModule({
  declarations: [
    MissionsListComponent,
    MissionFormDialogComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    MissionsRoutingModule
  ]
})
export class MissionsModule { }
