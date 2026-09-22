import { Component, ElementRef, OnInit, AfterViewChecked, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { ChatService } from '../../core/services/chat.service';
import { ChatMessage } from '../../core/models/chat-message.model';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements OnInit, AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  messages$: Observable<ChatMessage[]>;
  messageInput = '';

  constructor(private chatService: ChatService) {
    this.messages$ = this.chatService.messages$;
  }

  ngOnInit(): void {}

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  sendMessage(): void {
    if (!this.messageInput.trim()) return;
    this.chatService.sendMessage(this.messageInput);
    this.messageInput = '';
  }

  executeCommand(cmd: string): void {
    this.chatService.sendMessage(cmd);
  }

  triggerRandomMessage(): void {
    this.chatService.triggerRandomCrewMessage();
  }

  private scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }
}
