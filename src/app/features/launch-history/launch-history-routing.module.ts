import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LaunchHistoryComponent } from './launch-history.component';

const routes: Routes = [
  { path: '', component: LaunchHistoryComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LaunchHistoryRoutingModule { }
