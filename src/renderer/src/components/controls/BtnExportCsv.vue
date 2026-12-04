<script setup lang="ts">
import Button from './base/Button.vue';
import Papa from 'papaparse';
import { charts } from '../../store/chartDataStore.js';
import { handleError } from '../../services/errorHandler.js';

function bundleCsv() {
  const entries = Object.entries(charts).filter(([, chart]) => chart.data.length);
  const rows = new Map();

  for (const [key, chart] of entries) {
    for (const [x, y] of chart.data) {
      if (!rows.has(x)) {
        rows.set(x, {});
      }
      rows.get(x)[key] = y;
    }
  }

  const format = (v) => String(v ?? '').replace('.', ',');
  const keys = entries.map(([key]) => key);

  const data = [...rows.keys()]
    .sort((a, b) => a - b)
    .map((x) => [format(x / 1000), ...keys.map((key) => format(rows.get(x)[key]))]);

  return Papa.unparse(
    { fields: ['Czas [s]', ...keys], data },
    { delimiter: ';', newline: '\r\n' }
  );
}

async function saveCsv(csv, filename = 'charts.csv'){
  try {
    const result = await window.api.saveCsv(csv, filename);
    if (result.saved) {
      handleError(`Zapisano: ${result.filePath}`);
    }
  }
  catch (err) {
    handleError(`Błąd zapisu: ${err.message}`);
  }
}

async function exportCharts() {
  if (!Object.values(charts).some((chart) => chart.data.length)) {
    handleError('Brak danych do eksportu');
    return;
  }

  try {
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-'); // czas UTC
    await saveCsv(bundleCsv(), `pomiary_${stamp}.csv`);
  } catch (err) {
    handleError(`Błąd eksportu: ${err.message}`);
  }
}

</script>

<template>
  <Button @click="exportCharts()">Export CSV</Button>
</template>