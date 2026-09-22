import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AstronautsRoutingModule } from './astronauts-routing.module';
import { AstronautsListComponent } from './astronauts-list.component';

@NgModule({
  declarations: [
    AstronautsListComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    AstronautsRoutingModule
  ]
})
export class AstronautsModule { }
