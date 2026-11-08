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
      <TelemetryChart :dataset="dataStore.thermo_ch2_0x12" />
      <TelemetryChart :dataset="dataStore.force1_ch1_0x21" />
      <TelemetryChart :dataset="dataStore.force1_ch2_0x22" />
    </div>
  </div>
</template>
