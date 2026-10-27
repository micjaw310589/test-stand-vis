<script setup>
import { ref, reactive, watch } from 'vue'
import WebSocketClient from '../services/websocketClient.js'

const client = reactive(new WebSocketClient())

const savedIp = localStorage.getItem('serverIp') || ''
const savedPort = localStorage.getItem('serverPort') || ''

const connColor = ref('red')
const ip = ref(savedIp)
const port = ref(savedPort)

watch(ip, (newIp) => {
    localStorage.setItem('serverIp', newIp)
})

watch(port, (newPort) => {
    localStorage.setItem('serverPort', newPort)
})

function connectionState() {
    if (client.isConnecting) {
        connColor.value = 'yellow'
        return 'Connecting...'
    }
    else if (client.isConnected) {
        connColor.value = 'green'
        return 'Connected'
    }
    else {
        connColor.value = 'red'
        return 'Disconnected'
    }
}
</script>

<template>
    <div>
        <label>IP: </label>
        <input v-model="ip" type="text"> <br />
        <label>Port: </label>
        <input v-model="port" type="number" min="1" max="65535">
        <div :style="{color: connColor}">
            {{ connectionState() }}
        </div>
        <button @click="client.connect(ip, port)" :disabled="client.isConnected || client.isConnecting">Connect</button>
        <button @click="client.disconnect" :disabled="!(client.isConnected) || client.isConnecting">Disconnect</button> <br />
        <div v-if="client.isErr" style="background-color: red; color: white;">Couldn't connect to the server</div>
    </div>
</template>
