import { Component, inject, OnInit } from '@angular/core';
import { WebSocketService } from '../services/web-socket-service';

@Component({
  selector: 'app-telemetry',
  imports: [],
  templateUrl: './telemetry.html',
  styleUrl: './telemetry.css',
})
export class Telemetry implements OnInit{
  private websocket = inject(WebSocketService);
  messages: any[];
  
  ngOnInit() {
    this.websocket.getMessages().subscribe( (message) => {
      this.messages.push(message);
    });
  }
}
