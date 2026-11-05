<script setup>
import CommandPanel from './components/CommandPanel.vue';
import ConnectionPanel from './components/ConnectionPanel.vue';
import TelemetryChart from './components/TelemetryChart.vue';
</script>

<template>
  <div class="dashboard-layout">
    <div class="sidebar">
      <ConnectionPanel />
      <CommandPanel />
    </div>

    <div class="main-content">
      <TelemetryChart />
    </div>
  </div>
</template>
