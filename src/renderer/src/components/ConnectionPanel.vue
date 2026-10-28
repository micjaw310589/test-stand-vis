<script setup>
import { ref, reactive, watch } from 'vue'
import ConnectionHandler from '../services/ConnectionHandler.js'

const client = reactive(new ConnectionHandler())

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
  <div class="connection-panel">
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
/* Główny kontener paneli */
.connection-panel {
    background-color: #1e1e20;
    color: #e4e4e7;
    padding: 24px;
    border-radius: 4px;
    font-family: system-ui, -apple-system, sans-serif;
    width: 320px;
    border: 1px solid #3f3f46;
}

/* Pola wprowadzania danych */
.input-group {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
}

.input-group label {
    width: 50px;
    font-size: 14px;
    font-weight: 500;
    color: #a1a1aa;
}

.input-group input {
    flex: 1;
    background-color: #27272a;
    color: #f4f4f5;
    border: 1px solid #3f3f46;
    padding: 8px 12px;
    border-radius: 2px;
    font-size: 14px;
    transition: border-color 0.2s;
}

.input-group input:focus {
    outline: none;
    border-color: #3b82f6;
}

/* Wskaźnik statusu */
.status-indicator {
    text-align: center;
    font-weight: 600;
    font-size: 16px;
    margin: 20px 0;
    letter-spacing: 0.5px;
}

/* Przyciski */
.button-group {
    display: flex;
    gap: 12px;
}

.btn {
    flex: 1;
    padding: 10px;
    border: none;
    border-radius: 2px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s, opacity 0.2s;
    color: #ffffff;
}

.btn-connect {
    background-color: #3f3f46;
}

.btn-connect:hover:not(:disabled) {
    background-color: #52525b;
}

.btn-disconnect {
    background-color: #3f3f46;
}

.btn-disconnect:hover:not(:disabled) {
    background-color: #52525b;
}

/* Stan nieaktywny przycisków */
.btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

/* Komunikat o błędzie */
.error-box {
    margin-top: 16px;
    background-color: rgba(239, 68, 68, 0.2);
    color: #f87171;
    border: 1px solid rgba(239, 68, 68, 0.3);
    padding: 10px;
    border-radius: 2px;
    text-align: center;
    font-size: 14px;
    font-weight: 500;
}
</style>