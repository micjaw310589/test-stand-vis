<script setup>
import CommandPanel from './components/CommandPanel.vue';
import ConnectionPanel from './components/ConnectionPanel.vue';
import BtnDownloadList from './components/controls/BtnDownloadList.vue';
import BtnExportCsv from './components/controls/BtnExportCsv.vue';
import BtnImportCsv from './components/controls/BtnImportCsv.vue';
import BtnResetCharts from './components/controls/BtnResetCharts.vue';
import DownloadListPage from './components/DownloadListPage.vue';
import MessagePanel from './components/MessagePanel.vue';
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
        <BtnResetCharts />
        <BtnImportCsv />
        <BtnExportCsv />
        <BtnDownloadList class="download-btn" />
      </div>

      <div class="main-content">
        <TelemetryChart />
        <TelemetryChart />
        <TelemetryChart />
        <TelemetryChart />

        <div class="bottom-panel">
          <MessagePanel />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
#main {
  height: 100vh;
  overflow: hidden;
}

.dashboard-layout {
  display: flex;
  gap: 24px;
  padding: 24px;
  height: 100%;
  box-sizing: border-box;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
  flex-shrink: 0;
  height: 100%;
  min-height: 0;
}

.sidebar > :first-child {
  flex-shrink: 0;
}

.download-btn {
  margin-top: auto;
  flex: 0 0 40px;
  height: 40px;
  width: 100%;
}

.main-content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

/* Zapobiega rozpychaniu komórek siatki przez domyślne min-height kontenera wykresu */
.main-content :deep(.telemetry-panel),
.main-content :deep(.chart-wrapper),
.main-content :deep(.chart-container) {
  min-width: 0;
  min-height: 0;
}

.bottom-panel {
  display: flex;
  grid-column: span 2;
  height: 40px;
}

.bottom-panel :deep(div){
  flex: 1;
}

</style>