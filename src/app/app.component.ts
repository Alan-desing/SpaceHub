import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'SpaceHub';
  isMobileSidenavOpen = false;

  toggleSidenav(): void {
    this.isMobileSidenavOpen = !this.isMobileSidenavOpen;
  }
}
