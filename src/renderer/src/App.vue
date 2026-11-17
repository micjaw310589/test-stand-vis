<script setup>
import CommandPanel from './components/CommandPanel.vue';
import ConnectionPanel from './components/ConnectionPanel.vue';
import DownloadList from './components/DownloadList.vue';
import TelemetryChart from './components/TelemetryChart.vue';
import HttpClient from './models/httpClient.js';
</script>

<template>
  <div class="dashboard-layout">
    <div class="sidebar">
      <ConnectionPanel />
      <CommandPanel />
      <DownloadList />
    </div>

    <div class="main-content">
      <TelemetryChart />
    </div>
  </div>
</template>
