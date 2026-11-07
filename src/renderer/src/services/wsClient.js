import { parseData } from "../store/chartDataStore";

const rawDataBuffer = [];

export default class WSClient {

  constructor() {
    this.serverUrl = "";
    this.socket = null;
    this.isConnected = false;
    this.isConnecting = false;
    this.isErr = false;

      this.socket.onerror = (error) => {
      console.log("ERR:", error);

      this.isErr = true;
      this.isConnecting = false;

      // TODO: this must change
      // timing out on error message shouldn't be up to ws client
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
      parseData(rawDataBuffer);
    };
  }

  connect(ip, port) {
    if (this.socket && this.socket.readyState !== WebSocket.CLOSED) {
      return;
    }

    if (ip === null || ip === '' ||
        port === null || port === '') {
      return;
    }

    this.serverUrl = "ws://" + ip + ":" + port + "/ws";
    this.socket = new WebSocket(this.serverUrl);
    this.isConnecting = true;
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

      return true;
    }
    return false;
  }
}
