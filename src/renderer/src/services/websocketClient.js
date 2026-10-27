export default class WebSocketClient {

    constructor() {
        this.serverUrl = ''
        this.socket = null
        this.isConnected = false
        this.isConnecting = false
        this.isErr = false
    }

    connect(ip, port) {
        if (this.socket && this.socket.readyState !== WebSocket.CLOSED) {
            return
        }

        if (ip == null || port == null) {
            return
        }

        this.serverUrl = 'ws://' + ip + ':' + port + '/ws'
        this.socket = new WebSocket(this.serverUrl)
        this.isConnecting = true
        
        this.socket.onerror = (error) => {
            console.log("ERR:", error)

            this.isErr = true
            this.isConnecting = false
            setTimeout(() => {
                this.isErr = false
            }, 4000)
        }

        this.socket.onopen = () => {
            console.log("Connected:", this.socket.url)
            // set data to display connected state in the view

            this.isConnected = true
            this.isConnecting = false
            this.isErr = false
        }

        this.socket.onclose = () => {
            console.log("Disconnected")
            // set data to display disconnected state in the view

            this.isConnected = false
            this.isConnecting = false
            this.serverUrl = ''
            this.isErr = false
        }

        this.socket.onmessage = (event) => {
            console.log("Received:", event.data)
            // add received data to arrays and refresh graphs
        }
    }

    disconnect() {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.close(1000, "Connection terminated by client")
        }
    }

    sendCommand(command) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN){
            this.socket.send(command)
            console.log("Sent command:", command)
            // ??? display send confirmation in UI ???
        }
        else {
            // display failure info in UI
        }
    }
}
