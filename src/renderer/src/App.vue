<script setup>
import CommandPanel from './components/CommandPanel.vue';
import ConnectionPanel from './components/ConnectionPanel.vue';
import BtnDownloadList from './components/controls/BtnDownloadList.vue';
import DownloadListPage from './components/DownloadListPage.vue';
import TelemetryChart from './components/TelemetryChart.vue';

const currentHash = window.location.hash;
</script>

<template>
  <DownloadListPage v-if="currentHash === '#/download'" />

  <div id="main" v-else>

    <div class="dashboard-layout">
      <div class="sidebar">
        <ConnectionPanel />
        <CommandPanel />
        <DownloadListButton />
      </div>

      <div class="main-content">
        <TelemetryChart />
      </div>
    </div>

  </div>
</template>
