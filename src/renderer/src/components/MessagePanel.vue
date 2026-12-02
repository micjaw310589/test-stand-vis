<script setup>
import { errorMsg } from '../services/errorHandler';

</script>

<template>
  <div v-if="errorMsg">
    <p>{{ errorMsg }}</p>
  </div>
</template>

<style scoped>
div {
  display: flex;
  background-color: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 4px;
  color: #f87171;
  font-family: system-ui, -apple-system, sans-serif;
  align-items: center;
  justify-content: center;
}

p {
  font-weight: bold;
}
</style>