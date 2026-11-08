<script setup>
import CommandPanel from './components/CommandPanel.vue';
import ConnectionPanel from './components/ConnectionPanel.vue';
import TelemetryChart from './components/TelemetryChart.vue';

import * as dataStore from './store/chartDataStore.js'
</script>

<template>
  <div class="dashboard-layout">
    <div class="sidebar">
      <ConnectionPanel />
      <CommandPanel />
    </div>

    <div class="main-content">
      <TelemetryChart :dataset="dataStore.thermo_ch1_0x11" />
    </div>
  </div>
</template>
