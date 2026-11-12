<script setup>
import CommandPanel from './components/CommandPanel.vue';
import ConnectionPanel from './components/ConnectionPanel.vue';
import TelemetryChart from './components/TelemetryChart.vue';
import { selectedDataset } from './services/chartService.js';
</script>

<template>
  <div class="dashboard-layout">
    <div class="sidebar">
      <ConnectionPanel />
      <CommandPanel />
    </div>

    <div class="main-content">
      <TelemetryChart :dataset="selectedDataset" />
    </div>
  </div>
</template>
