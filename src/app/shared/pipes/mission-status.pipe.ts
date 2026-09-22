import { Pipe, PipeTransform } from '@angular/core';
import { MissionStatus } from '../../core/models/mission.model';

@Pipe({
  name: 'missionStatus'
})
export class MissionStatusPipe implements PipeTransform {
  transform(status: MissionStatus): string {
    switch (status) {
      case 'Activa':
        return 'status-active';
      case 'Completada':
        return 'status-completed';
      case 'Fallida':
        return 'status-failed';
      default:
        return '';
    }
  }
}
