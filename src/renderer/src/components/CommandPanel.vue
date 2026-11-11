<script setup>
import { ref } from 'vue';
import { client } from '../services/chartService';

const commandContent = ref('');
const isSuccess = ref(null);
const infoColor = ref('#22c55e');

function send(command) {
	isSuccess.value = client.sendCommand(command);
}

function sendState() {
	if (isSuccess.value === true) {
		infoColor.value = ref('#22c55e');
		return 'Command Sent!';
	}
	else {
		infoColor.value = ref('#ef4444');
		return 'Failed to send command.'
	}
}
</script>

<template>
  <div class="panel">
    <div class="input-group">
      <label>Command:</label>
      <input
				v-model="commandContent"
				type="text"
				placeholder="COMMAND [-modifier] [argument]"
				/>
    </div>

    <div 
      v-if="isSuccess !== null"
      class="status-indicator"
      :style="{ color: infoColor }"
			>
      {{ sendState() }}
    </div>
		
		<div class="button-group">
			<button
				class="btn"
				:disabled="!client.isConnected"
				@click="send(commandContent)">
					Send
			</button>
		</div>
  </div>
</template>

<style scoped>
@import '../assets/panel.css';
</style>