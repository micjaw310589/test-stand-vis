<script setup>
import { ref } from 'vue';
import { client } from '../services/chartService';
import Button from './controls/base/Button.vue';

const commandContent = ref('');
const isSent = ref(false);
const infoColor = ref('#22c55e');

function send(command) {
	isSent.value = client.sendCommand(command);

	if (isSent.value === true) {
		setTimeout(() => {
			isSent.value = false;
		}, 5000);
	}
}

function sendState() {
	if (isSent.value === true) {
		infoColor.value = '#22c55e';
		return 'Command Sent!';
	}
	else {
		return '';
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
      v-if="isSent !== false"
      class="status-indicator"
      :style="{ color: infoColor }"
			>
      {{ sendState() }}
    </div>
		
		<div class="button-group">
			<Button
				:disabled="!client.isConnected"
				@click="send(commandContent)">
					Send
			</Button>
		</div>
  </div>
</template>

<style scoped>
@import '../assets/panel.css';
</style>