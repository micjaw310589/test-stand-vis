import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WebSocketService {
  private websocket: WebSocket;
  private receivedMessages: Subject<any> = new Subject();
  private messageBuffer: string[] = [];

  private fIntentionalClose: boolean;
  private reconnectTries = 0;

  errorMessage: string;
  
  constructor(){
    this.connect();
  }

  // TODO: make connect() public, so user will be able to reconnect manually
  private connect() {
    if (this.websocket == null ||
        this.websocket.readyState !== WebSocket.OPEN &&
        this.websocket.readyState !== WebSocket.CONNECTING) {
      this.websocket = new WebSocket('/ws');
    }

    this.websocket.onopen = () => {
      console.log("WS CONNECTED");
      this.reconnectTries = 0;
      this.flushBuffer();
    }

    this.websocket.onerror = (error) => {
      console.error("Websocket error:", error);
    }

    this.websocket.onmessage = (event) => {
      this.receivedMessages.next(event.data);
    }

    this.websocket.onclose = () => {
      console.log("WS connection closed");
      if (!this.fIntentionalClose) {
        this.reconnectTries++;
        console.log(`Reconnecting attempt ${this.reconnectTries}ms...`);
        setTimeout(() => this.connect(), 4000);
      }
    }
  }

  private flushBuffer() {
    while (this.messageBuffer.length > 0) {
      const msg = this.messageBuffer.shift();
      if (msg) {
        this.websocket.send(msg);
      }
    }
  }

  getMessages(): Observable<any> {
    return this.receivedMessages.asObservable();
  }

  sendMessage(msg: string) {
    if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
      this.websocket.send(msg);
    }
    else {
      console.warn("WS not open! Message Queued.");
      this.messageBuffer.push(msg);
    }
  }

  ngOnDestroy() {
    this.fIntentionalClose = true;
    if (this.websocket) {
      this.websocket.close();
    }
    this.receivedMessages.complete();
  }


  // =================================
  // ==== WERSJA RXJS (Z GEMINI!) ====
  // =================================

  // private socket$: WebSocketSubject<any>;

  // constructor() {
  //   const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    
  //   this.socket$ = webSocket({
  //     url: `${protocol}//${window.location.host}/ws`,
  //     deserializer: (msg) => msg.data // use JSON.parse(msg.data) if sending JSON
  //   });
  // }

  // getMessages() {
  //   // Automatically connects when the first subscriber listens
  //   // The retry/delay logic handles auto-reconnection flawlessly
  //   return this.socket$.pipe(
  //     retry({ delay: 5000 }) 
  //   );
  // }

  // sendMessage(msg: string) {
  //   // RxJS webSocket automatically queues messages if the socket isn't open yet
  //   this.socket$.next(msg);
  // }
}
