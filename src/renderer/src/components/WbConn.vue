<script setup>
import { ref } from 'vue'

const serverUrl = 'ws://localhost:5001/ws'
let ws = null

const connectionState = ref(false)
const text = ref('Disconnected')
const color = ref('red')

const command = ref('')
const sendStatus = ref('')
const receivedMessage = ref('')
const receivedTimestamp = ref(0)

function ws_conn() {
    if (ws && ws.readyState === WebSocket.OPEN){
        ws.close(1000, "Connection terminated by client")
    }
    else {
        text.value = 'Connecting...'
        color.value = 'orange'

        ws = new WebSocket(serverUrl)
        
        ws.onopen = () => {
            connectionState.value = true
            text.value = 'Connected to ' + serverUrl
            color.value = 'green'
        }

        ws.onclose = () => {
            connectionState.value = false
            text.value = "Disconnected"
            color.value = 'red'
            ws = null
        }

        ws.onmessage = (event) => {
            console.log("Received:", event.data)

            receivedMessage.value = event.data
            receivedTimestamp.value = event.timeStamp
        }
    }
}

function sendCommand() {
    if (ws && ws.readyState === WebSocket.OPEN){
        ws.send(command.value)
        sendStatus.value = 'Sent!'
        command.value = ''
    }
    else {
        sendStatus.value = 'ERR: Not connected to backend'
    }
}


</script>


<template>
    <div id="wb-conn">
        <div>Websocket state:</div>
        <div :style="{color: color}">
            {{ text }}
        </div>
        <button @click="ws_conn">{{ connectionState ? 'Disconnect' : 'Connect' }}</button>
    </div>

    <div id="data">
        <input v-model="command" type="text" placeholder="COMMAND [-modifier] [argument]"/>
        <button @click="sendCommand">Send</button>
        <div>Received data:</div>
        <p>{{ receivedMessage }}</p>
        <div>Timestamp: {{ receivedTimestamp }}</div>
    </div>
</template>