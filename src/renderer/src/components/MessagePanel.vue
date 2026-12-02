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
  min-width: 0;
  display: flex;
  background-color: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 4px;
  color: #f87171;
  font-family: system-ui, -apple-system, sans-serif;
  align-items: center;
  justify-content: center;
  padding-left: 7px;
  padding-right: 7px;
}

p {
  min-width: 0;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>