import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject, Observable } from 'rxjs';
import { ChatMessage } from '../models/chat-message.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  // Requirement S4: Receive messages generated via a Subject
  private chatSubject = new Subject<ChatMessage>();
  chat$ = this.chatSubject.asObservable();

  private historySubject = new BehaviorSubject<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'Sistema',
      text: 'Canal de comunicación encriptado establecido con Artemis II.',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      type: 'info'
    },
    {
      id: 'msg-2',
      sender: 'Nave',
      text: 'Control SpaceHub, Orion reporta telemetría nominal. Altitud lunar 120,000 km.',
      timestamp: new Date(Date.now() - 1000 * 60 * 8),
      type: 'success'
    },
    {
      id: 'msg-3',
      sender: 'Control',
      text: 'Recibido Orion. Mantengan vector de empuje actual.',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      type: 'info'
    }
  ]);
  messages$: Observable<ChatMessage[]> = this.historySubject.asObservable();

  constructor() {
    // Listen to subject to append messages to history
    this.chat$.subscribe(msg => {
      if (msg.text === 'CLEAR_CONSOLE') {
        this.historySubject.next([]);
        return;
      }
      const current = this.historySubject.getValue();
      this.historySubject.next([...current, msg]);
    });
  }

  sendMessage(text: string): void {
    const trimmed = text.trim();
    if (!trimmed) return;

    // Emit user message
    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'Control',
      text: trimmed,
      timestamp: new Date(),
      isCommand: trimmed.startsWith('/') || trimmed.toLowerCase() === 'help' || trimmed.toLowerCase() === 'status' || trimmed.toLowerCase() === 'telemetry'
    };

    this.chatSubject.next(userMsg);

    // Process commands
    const lower = trimmed.toLowerCase();
    if (lower === 'help' || lower === '/help') {
      this.handleHelpCommand();
    } else if (lower === 'status' || lower === '/status') {
      this.handleStatusCommand();
    } else if (lower === 'telemetry' || lower === '/telemetry') {
      this.handleTelemetryCommand();
    } else if (lower === 'clear' || lower === '/clear') {
      this.chatSubject.next({
        id: 'msg-' + Date.now(),
        sender: 'Sistema',
        text: 'CLEAR_CONSOLE',
        timestamp: new Date()
      });
    } else {
      // Simulate automated crew response after a short delay
      setTimeout(() => {
        this.generateAutomatedResponse(trimmed);
      }, 1200);
    }
  }

  private handleHelpCommand(): void {
    setTimeout(() => {
      this.chatSubject.next({
        id: 'msg-' + Date.now(),
        sender: 'Sistema',
        text: 'Comandos disponibles: "status" (estado del centro), "help" (lista de ayuda), "telemetry" (datos de órbita y tripulación), "clear" (limpiar consola).',
        timestamp: new Date(),
        type: 'info'
      });
    }, 400);
  }

  private handleStatusCommand(): void {
    setTimeout(() => {
      this.chatSubject.next({
        id: 'msg-' + Date.now(),
        sender: 'Sistema',
        text: '[ESTADO SPACEHUB] Sistema 100% Operativo. 5 Misiones activas en monitoreo. Enlace de comunicaciones 4.8 GHz estable.',
        timestamp: new Date(),
        type: 'success'
      });
    }, 400);
  }

  private handleTelemetryCommand(): void {
    setTimeout(() => {
      this.chatSubject.next({
        id: 'msg-' + Date.now(),
        sender: 'Sistema',
        text: '[TELEMETRÍA ORION] Altitud: 384,400 km | Vel: 7,820 km/h | Presión Cabina: 101.3 kPa | O2: 98%.',
        timestamp: new Date(),
        type: 'warning'
      });
    }, 400);
  }

  private generateAutomatedResponse(userText: string): void {
    const responses = [
      'Entendido Control, confirmamos recepción de datos.',
      'Sistemas ajustados según la última directiva.',
      'Verificando lecturas de sensores de navegación.',
      'Comandante Wiseman reporta estado de la tripulación en verde.'
    ];
    const randomResp = responses[Math.floor(Math.random() * responses.length)];
    this.chatSubject.next({
      id: 'msg-' + Date.now(),
      sender: 'Nave',
      text: randomResp,
      timestamp: new Date(),
      type: 'info'
    });
  }

  triggerRandomCrewMessage(): void {
    const messages = [
      'Orion ha cruzado la órbita de inyección lunar.',
      'Prueba de propulsores de maniobra completada con éxito.',
      'Reporte de salud: Todos los tripulantes estables.',
      'Verificación rutinaria de paneles solares finalizada.'
    ];
    const text = messages[Math.floor(Math.random() * messages.length)];
    this.chatSubject.next({
      id: 'msg-' + Date.now(),
      sender: 'Nave',
      text,
      timestamp: new Date(),
      type: 'info'
    });
  }
}
