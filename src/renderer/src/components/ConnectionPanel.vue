<script setup>
import { ref, reactive } from 'vue'
import WebSocketClient from '../services/websocketClient.js'

const client = reactive(new WebSocketClient())

const connColor = ref('red')
const ip = ref(null)
const port = ref(null)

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
    <div id="wb-conn">
        <label for="ip-input">IP: </label><input v-model="ip" name="ip-input" type="text"> <br />
        <label for="port-input">Port: </label><input v-model="port" name="port-input" type="number" min="1" max="65535">
        <div :style="{color: connColor}">
            {{ connectionState() }}
        </div>
        <button @click="client.connect(ip, port)" :disabled="client.isConnected || client.isConnecting">Connect</button>
        <button @click="client.disconnect" :disabled="!(client.isConnected) || client.isConnecting">Disconnect</button>
    </div>
</template>
