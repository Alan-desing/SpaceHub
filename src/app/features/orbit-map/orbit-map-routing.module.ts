import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrbitMapComponent } from './orbit-map.component';

const routes: Routes = [
  { path: '', component: OrbitMapComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrbitMapRoutingModule { }
