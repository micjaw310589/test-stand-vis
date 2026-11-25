<script setup>
import { ref } from 'vue';
import { client } from '../services/chartService';
import Button from './controls/base/Button.vue';

const lastCommand = ref('');
const sendStatus = ref('idle'); // 'idle' | 'sent' | 'error'

const rawCommand = ref('');
const filename = ref('');
const duration = ref(10);
const channel = ref('f1');
const setValue = ref('y');
const outChannel = ref('o1');
const outMode = ref('OFF');

let statusTimer = null;

function send(command) {
  const cmd = command.trim();
  if (!cmd) return;

  lastCommand.value = cmd;
  const ok = client.sendCommand(cmd);
  sendStatus.value = ok ? 'sent' : 'error';

  if (statusTimer) clearTimeout(statusTimer);
  statusTimer = setTimeout(() => {
    sendStatus.value = 'idle';
  }, 4000);
}

function sendRaw() {
  if (!rawCommand.value.trim()) return;
  send(rawCommand.value);
  rawCommand.value = '';
}

function onChannelChange() {
  setValue.value = channel.value.startsWith('o') ? 500 : 'y';
}
</script>

<template>
  <div class="panel command-panel">
    <!-- Last sent command status -->
    <div class="section">
      <div class="section-title">Last Sent Command</div>
      <div
        class="command-log"
        :class="{
          'is-sent': sendStatus === 'sent',
          'is-error': sendStatus === 'error'
        }"
      >
        <span class="cmd-text">{{ lastCommand || '—' }}</span>
        <span v-if="sendStatus === 'sent'" class="cmd-badge sent">SENT</span>
        <span v-else-if="sendStatus === 'error'" class="cmd-badge error">NOT CONNECTED</span>
      </div>
    </div>

    <!-- System state commands -->
    <div class="section">
      <div class="section-title">System Control</div>
      <div class="split-row">
        <input
          v-model.number="duration"
          type="number"
          min="1"
          placeholder="Time [s]"
        >
        <Button
          :disabled="!client.isConnected || !duration || duration <= 0"
          @click="send(`START ${duration}`)"
        >
          START
        </Button>
      </div>
      <div class="grid-3">
        <Button :disabled="!client.isConnected" @click="send('STATUS')">
          STATUS
        </Button>
        <Button :disabled="!client.isConnected" @click="send('STOP')">
          STOP
        </Button>
        <Button :disabled="!client.isConnected" @click="send('RESET')">
          RESET
        </Button>
      </div>
    </div>

    <!-- Get File -->
    <div class="section">
      <div class="section-title">Create File</div>
      <div class="split-row">
        <input
          v-model="filename"
          type="text"
          placeholder="filename.txt"
        >
        <Button
          :disabled="!client.isConnected || !filename.trim()"
          @click="send(`FILE ${filename.trim()}`)"
        >
          FILE
        </Button>
      </div>
    </div>

    <!-- Channel configuration (SET / GET) -->
    <div class="section">
      <div class="section-title">Channels (SET / GET)</div>
      <div class="split-row stretch">
        <div class="stack-col">
          <select v-model="channel" @change="onChannelChange">
            <optgroup label="Force (ADS1234)">
              <option v-for="n in 8" :key="`f${n}`" :value="`f${n}`">-f{{ n }}</option>
            </optgroup>
            <optgroup label="Thermocouple (MCP9601)">
              <option v-for="n in 3" :key="`t${n}`" :value="`t${n}`">-t{{ n }}</option>
            </optgroup>
            <optgroup label="Internal ADC">
              <option v-for="n in 2" :key="`a${n}`" :value="`a${n}`">-a{{ n }}</option>
            </optgroup>
            <optgroup label="Output Period [ms]">
              <option v-for="n in 3" :key="`o${n}`" :value="`o${n}`">-o{{ n }}</option>
            </optgroup>
          </select>

          <input
            v-if="channel.startsWith('o')"
            v-model.number="setValue"
            type="number"
            min="0"
            placeholder="ms"
          >
          <select v-else v-model="setValue">
            <option value="y">y (on)</option>
            <option value="n">n (off)</option>
          </select>
        </div>

        <div class="stack-col">
          <Button
            :disabled="!client.isConnected"
            @click="send(`SET -${channel} ${setValue}`)"
          >
            SET
          </Button>
          <Button
            :disabled="!client.isConnected"
            @click="send(`GET -${channel}`)"
          >
            GET
          </Button>
        </div>
      </div>
    </div>

    <!-- Output GPIO control (OMODE / OWRITE) -->
    <div class="section">
      <div class="section-title">Outputs GPIO</div>
      <div class="grid-2">
        <select v-model="outChannel">
          <option value="o1">-o1</option>
          <option value="o2">-o2</option>
          <option value="o3">-o3</option>
        </select>

        <select v-model="outMode">
          <option value="OFF">OFF</option>
          <option value="PULSE">PULSE</option>
          <option value="PERSIST">PERSIST</option>
          <option value="API">API</option>
        </select>
      </div>
      <div class="grid-3">
        <Button
          :disabled="!client.isConnected"
          @click="send(`OMODE -${outChannel} ${outMode}`)"
        >
          OMODE
        </Button>
        <Button
          :disabled="!client.isConnected"
          @click="send(`OWRITE -${outChannel} h`)"
        >
          OWRITE h
        </Button>
        <Button
          :disabled="!client.isConnected"
          @click="send(`OWRITE -${outChannel} l`)"
        >
          OWRITE l
        </Button>
      </div>
    </div>

    <!-- Raw command input (at the bottom) -->
    <div class="section">
      <div class="section-title" >Custom Command</div>
      <form class="split-row" @submit.prevent="sendRaw">
        <input
          v-model="rawCommand"
          type="text"
          placeholder="COMMAND [-m] [arg]"
          class="command-log"
        >
        <Button
          type="submit"
          :disabled="!client.isConnected || !rawCommand.trim()"
        >
          SEND
        </Button>
      </form>
    </div>
  </div>
</template>

<style scoped>
@import '../assets/panel.css';

.command-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px;
  overflow-y: auto;
  min-height: 0;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #2e2e32;
}

.section:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.section-title {
  font-size: 12px;
  font-weight: 600;
  color: #a1a1aa;
  letter-spacing: 0.4px;
  text-transform: uppercase;
}

/* Siatka 2 równych kolumn (2 comboboxy w Outputs GPIO) */
.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

/* Siatka 3 równych kolumn (3 przyciski w Outputs GPIO oraz System Control) */
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

/*
 * Układ 2-kolumnowy z prawą kolumną o szerokości identycznej jak 1/3 w .grid-3:
 * prawa kolumna = calc((100% - 16px) / 3), dzięki czemu Send, FILE, START, SET, GET
 * oraz OMODE mają identyczną proporcję szerokości względem kontenera.
 */
.split-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) calc((100% - 16px) / 3);
  gap: 8px;
  align-items: center;
}

.split-row.stretch {
  align-items: stretch;
}

.stack-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

input,
select {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  background-color: #27272a;
  color: #f4f4f5;
  border: 1px solid #3f3f46;
  padding: 7px 10px;
  border-radius: 2px;
  font-size: 13px;
  transition: border-color 0.2s;
}

input:focus,
select:focus {
  outline: none;
  border-color: #3b82f6;
}

:deep(.btn) {
  width: 100%;
  padding: 7px 8px;
  font-size: 13px;
}

.command-log {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background-color: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 2px;
  padding: 7px 10px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  color: #a1a1aa;
  transition: border-color 0.2s, color 0.2s;
}

.command-log.is-sent {
  border-color: rgba(34, 197, 94, 0.5);
  color: #22c55e;
}

.command-log.is-error {
  border-color: rgba(239, 68, 68, 0.5);
  color: #ef4444;
}

.cmd-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cmd-badge {
  flex-shrink: 0;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 2px;
}

.cmd-badge.sent {
  background-color: rgba(34, 197, 94, 0.15);
  color: #22c55e;
}

.cmd-badge.error {
  background-color: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}
</style>
