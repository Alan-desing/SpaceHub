export type MissionStatus = 'Activa' | 'Completada' | 'Fallida';

export interface Mission {
  id: string;
  name: string;
  code: string;
  status: MissionStatus;
  progress: number;
  launchDate: string;
  crewCount: number;
  orbitType: string;
  description: string;
}
