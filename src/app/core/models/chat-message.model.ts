export interface ChatMessage {
  id: string;
  sender: 'Control' | 'Nave' | 'Sistema';
  text: string;
  timestamp: Date;
  isCommand?: boolean;
  type?: 'info' | 'warning' | 'success' | 'danger';
}
