import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { AstronautService } from '../../core/services/astronaut.service';
import { Astronaut } from '../../core/models/astronaut.model';

@Component({
  selector: 'app-astronauts-list',
  templateUrl: './astronauts-list.component.html',
  styleUrl: './astronauts-list.component.scss'
})
export class AstronautsListComponent implements OnInit {
  astronauts$: Observable<Astronaut[]>;

  constructor(private astronautService: AstronautService) {
    this.astronauts$ = this.astronautService.getAstronauts();
  }

  ngOnInit(): void {}
}
