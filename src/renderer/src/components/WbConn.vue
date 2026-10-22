<script setup>
import { ref } from 'vue'

const serverUrl = 'ws://localhost:5001/ws'
const ws = new WebSocket(serverUrl)

const color = ref('red')
const text = ref('Disconnected')

ws.onopen = () => {
    color.value = 'green'
    text.value = 'Connected to ' + ws.url
}

ws.onclose = () => {
    color.value = 'red'
    text.value = 'Disconnected'
}
</script>


<template>
    <div>Websocket state:</div>
    <div :style="{color: color}">
        {{ text }}
    </div>
</template>