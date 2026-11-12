<script setup>
import { datasetsDict, selectedDataset } from '../services/chartService';

</script>

<template>

  <select id="set-chart-dataset" v-model="selectedDataset">
    <option 
      v-for="[key, datasetArray] in datasetsDict" 
      :key="key" 
      :value="datasetArray">
      {{ key }}
    </option>
  </select>

</template>