<script setup>
import Papa from 'papaparse';
import { charts } from '../../store/chartDataStore';
import Button from './base/Button.vue';
import { messageHandler } from '../../services/messageHandler.js';


function loadChartsFromCsv(content) {
  const { data, meta } = Papa.parse(content.replace(/^\uFEFF/, ''), {
    header: true,
    delimiter: ';',
    skipEmptyLines: true
  });

  const timeField = 'Czas [s]';
  const keys = (meta.fields ?? []).filter((key) => Object.hasOwn(charts, key));

  if (!meta.fields?.includes(timeField) || !keys.length) {
    throw new Error('Nieprawidłowy format pliku');
  }

  const toNumber = (v) => (v?.trim() ? Number(v.replace(',', '.')) : NaN);

  // czyścimy wszystkie kanały, żeby nie mieszać starych danych z nowymi
  Object.values(charts).forEach((chart) => chart.reset());

  for (const row of data) {
    const x = Math.round(toNumber(row[timeField]) * 1000);
    if (!Number.isFinite(x)) {
      continue;
    }

    for (const key of keys) {
      const y = toNumber(row[key]);
      if (Number.isFinite(y)) {
        charts[key].push([x, y]);
      }
    }
  }
}

async function importCharts() {
  try {
    const result = await window.api.loadCsv();
    if (!result.opened) {
      return;
    }

    loadChartsFromCsv(result.content);
    messageHandler(`Loaded: ${result.filePath}`, true);
  } catch (err) {
    messageHandler(`Import failed: ${err.message}`);
  }
}

</script>

<template>
  <Button @click="importCharts()">Import CSV</Button>
</template>