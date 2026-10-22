<script setup>
import { ref } from 'vue'

const serverUrl = 'ws://localhost:5001/ws'
let ws = null

const connectionState = ref(false)
const text = ref('Disconnected')
const color = ref('red')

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
    }
}

</script>


<template>
    <div>Websocket state:</div>
    <div :style="{color: color}">
        {{ text }}
    </div>
    <button @click="ws_conn">{{ connectionState ? 'Disconnect' : 'Connect' }}</button>
</template>