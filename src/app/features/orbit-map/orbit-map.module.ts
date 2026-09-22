import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { OrbitMapRoutingModule } from './orbit-map-routing.module';
import { OrbitMapComponent } from './orbit-map.component';

@NgModule({
  declarations: [
    OrbitMapComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    OrbitMapRoutingModule
  ]
})
export class OrbitMapModule { }
