
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AiChatService } from '../../core/services/ai-chat';

@Component({
  selector: 'app-chat', 
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.scss'
})
export class Chat {
// test
  private aiService = inject(AiChatService);

  message = signal(''); 
  reply = signal('');
  loading = signal(false);

  sendMessage(): void {
    const text = this.message().trim();

    if (!text || this.loading()) return;

    this.loading.set(true);
    this.reply.set('');

    this.aiService.sendMessage(text).subscribe({
      next: (response) => {
        this.reply.set(response.reply);
        this.message.set('');
        this.loading.set(false);
      },
      error: () => {
        this.reply.set('Unable to connect to AI. Please try again.');
        this.loading.set(false);
      }
    });
  }
}
