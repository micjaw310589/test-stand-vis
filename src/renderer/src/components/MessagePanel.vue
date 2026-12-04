<script setup>
import { ref, watch } from 'vue';
import { errorMsg } from '../services/errorHandler';

const ack = ref(true);

watch(errorMsg, () => {
  ack.value = false;
})

</script>

<template>
  <div class="message-box" v-show="errorMsg && !ack" @click="ack = true">
    <p class="content">{{ errorMsg }}</p>
  </div>
</template>

<style scoped>
.message-box {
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

.content {
  min-width: 0;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>