<script setup>
import { datasetsDict, selectedDataset } from '../services/chartService';

</script>

<template>

  <select id="set-chart-dataset" v-model="selectedDataset">
    <option v-for="key in Array.from(datasetsDict.keys())" :value="datasetsDict.get(key)">
      {{ key }}
    </option>
  </select>

</template>