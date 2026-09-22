export type LaunchStatus = 'Éxito' | 'Fallido' | 'Abortado';

export interface LaunchItem {
  id: string;
  missionName: string;
  rocket: string;
  launchDate: string;
  year: number;
  status: LaunchStatus;
  payload: string;
  launchSite: string;
}
