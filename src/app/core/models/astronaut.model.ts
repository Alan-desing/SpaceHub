export type HealthStatus = 'Óptimo' | 'Estable' | 'Crítico';

export interface Astronaut {
  id: string;
  name: string;
  role: string;
  missionName: string;
  healthStatus: HealthStatus;
  heartRate: number;
  oxygenLevel: number;
  avatarUrl?: string;
}
