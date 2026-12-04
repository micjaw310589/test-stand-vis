<script setup>
import { resetAllCharts } from '../../store/chartDataStore';
import Button from './base/Button.vue';

</script>

<template>
  <Button @click="resetAllCharts()">Clear all charts</Button>
</template>
