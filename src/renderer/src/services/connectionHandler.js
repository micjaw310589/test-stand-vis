import { parseData } from "../store/chartDataStore";

const rawDataBuffer = [];

export default class ConnectionHandler {

  static DATA_SEND_INTERVAL_MS = 250;

  constructor() {
    this.BUFFER_LIMIT = 1;
    this.serverUrl = "";
    this.socket = null;
    this.isConnected = false;
    this.isConnecting = false;
    this.isErr = false;
  }

  connect(ip, port) {
    if (this.socket && this.socket.readyState !== WebSocket.CLOSED) {
      return;
    }

    if (ip == null || port == null) {
      return;
    }

    this.serverUrl = "ws://" + ip + ":" + port + "/ws";
    this.socket = new WebSocket(this.serverUrl);
    this.isConnecting = true;

    this.socket.onerror = (error) => {
      console.log("ERR:", error);

      this.isErr = true;
      this.isConnecting = false;
      setTimeout(() => {
        this.isErr = false;
      }, 4000);
    };

    this.socket.onopen = () => {
      console.log("Connected:", this.socket.url);

      this.isConnected = true;
      this.isConnecting = false;
      this.isErr = false;
    };

    this.socket.onclose = () => {
      console.log("Disconnected");

      this.isConnected = false;
      this.isConnecting = false;
      this.serverUrl = "";
      this.isErr = false;
    };

    this.socket.onmessage = (event) => {
      console.log("Received:", event.data);
      rawDataBuffer.push(event.data);

      if (rawDataBuffer.length >= this.BUFFER_LIMIT) {
        parseData(rawDataBuffer);
        rawDataBuffer.length = 0; // clear buffer
      }
    };
  }

  disconnect() {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.close(1000, "Connection terminated by client");
    }
  }

  sendCommand(command) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(command);
      console.log("Sent command:", command);
      // ??? display send confirmation in UI ???
    } else {
      // display failure info in UI
    }
  }
  
  setBufferDrainInterval(miliseconds) {
    this.BUFFER_LIMIT = Math.floor(miliseconds / ConnectionHandler.DATA_SEND_INTERVAL_MS);

    if (this.BUFFER_LIMIT < 1) {
      this.BUFFER_LIMIT = 1;
    }
  }
}
