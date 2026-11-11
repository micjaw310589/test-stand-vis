<script setup>
import { ref, watch } from 'vue'
import { client } from '../services/chartService'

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
        connColor.value = '#eab308'
        return 'Connecting...'
    }
    else if (client.isConnected) {
        connColor.value = '#22c55e'
        return 'Connected'
    }
    else {
        connColor.value = '#ef4444'
        return 'Disconnected'
    }
}
</script>

<template>
  <div class="panel">
    <div class="input-group">
      <label>IP:</label>
      <input
        v-model="ip"
        type="text"
        placeholder="127.0.0.1"
      >
    </div>
        
    <div class="input-group">
      <label>Port:</label>
      <input
        v-model="port"
        type="number"
        min="1"
        max="65535"
        placeholder="5001"
      >
    </div>
        
    <div
      class="status-indicator"
      :style="{ color: connColor }"
    >
      {{ connectionState() }}
    </div>
        
    <div class="button-group">
      <button
        class="btn btn-connect"
        :disabled="client.isConnected || client.isConnecting"
        @click="client.connect(ip, port)"
      >
        Connect
      </button>
      <button
        class="btn btn-disconnect"
        :disabled="!client.isConnected || client.isConnecting"
        @click="client.disconnect"
      >
        Disconnect
      </button>
    </div>
        
    <div
      v-if="client.isErr"
      class="error-box"
    >
      Couldn't connect to the server
    </div>
  </div>
</template>

<style scoped>
@import '../assets/panel.css';
</style>