import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChatResponse {
  success: boolean;
  reply: string;
}

@Injectable({
  providedIn: 'root'
})
export class AiChatService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8000/api/chat/';

  sendMessage(message: string): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(
      this.apiUrl,
      { message }
    );
  }
}