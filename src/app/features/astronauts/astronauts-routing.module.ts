import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AstronautsListComponent } from './astronauts-list.component';

const routes: Routes = [
  { path: '', component: AstronautsListComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AstronautsRoutingModule { }
