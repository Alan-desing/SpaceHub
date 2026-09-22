import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { LaunchHistoryRoutingModule } from './launch-history-routing.module';
import { LaunchHistoryComponent } from './launch-history.component';

@NgModule({
  declarations: [
    LaunchHistoryComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    LaunchHistoryRoutingModule
  ]
})
export class LaunchHistoryModule { }
