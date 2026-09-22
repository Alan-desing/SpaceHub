import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule)
  },
  {
    path: 'missions',
    loadChildren: () => import('./features/missions/missions.module').then(m => m.MissionsModule)
  },
  {
    path: 'orbit-map',
    loadChildren: () => import('./features/orbit-map/orbit-map.module').then(m => m.OrbitMapModule)
  },
  {
    path: 'astronauts',
    loadChildren: () => import('./features/astronauts/astronauts.module').then(m => m.AstronautsModule)
  },
  {
    path: 'chat',
    loadChildren: () => import('./features/chat/chat.module').then(m => m.ChatModule)
  },
  {
    path: 'launch-history',
    loadChildren: () => import('./features/launch-history/launch-history.module').then(m => m.LaunchHistoryModule)
  },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
