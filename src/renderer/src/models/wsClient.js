const rawDataBuffer = [];

export default class WSClient {

  constructor(onDataReceiveCallback, onErrReceiveCallback) {
    this.onDataReceiveCallback = onDataReceiveCallback;
    this.onErrReceiveCallback = onErrReceiveCallback;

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

    if (ip === null || ip === '' ||
        port === null || port === '') {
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
      const received = event.data;

      if (received.startsWith('\"DATA')) {
        rawDataBuffer.push(received);
        this.onDataReceiveCallback(rawDataBuffer);
        // this.onErrReceiveCallback(received);
      }
      else if (received.startsWith('\"ERR')) {
        this.onErrReceiveCallback(received);
      }
      else {
        console.log("Received unknown message:", received);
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

      return true;
    }
    return false;
  }
}
