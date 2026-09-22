import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  @Output() navigate = new EventEmitter<void>();

  navItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Misiones (CRUD)', icon: 'space_dashboard', route: '/missions' },
    { label: 'Mapa de Trayectoria', icon: 'public', route: '/orbit-map' },
    { label: 'Astronautas', icon: 'groups', route: '/astronauts' },
    { label: 'Chat de Control', icon: 'forum', route: '/chat' },
    { label: 'Historial Lanzamientos', icon: 'history', route: '/launch-history' }
  ];

  onItemClick(): void {
    this.navigate.emit();
  }
}
