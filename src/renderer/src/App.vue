<script setup>
import CommandPanel from './components/CommandPanel.vue';
import ConnectionPanel from './components/ConnectionPanel.vue';
import TelemetryChart from './components/TelemetryChart.vue';
import HttpClient from './models/httpClient.js';
</script>

<template>
  <div class="dashboard-layout">
    <div class="sidebar">
      <ConnectionPanel />
      <CommandPanel />
      <button @click="HttpClient.get('http://localhost:5000/download')"> Download files </button>
    </div>

    <div class="main-content">
      <TelemetryChart />
    </div>
  </div>
</template>
