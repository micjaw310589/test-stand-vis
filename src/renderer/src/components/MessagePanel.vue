<script setup>
import { ref, watch } from 'vue';
import { isSuccess, msg } from '../services/messageHandler';

const ack = ref(true);
const successful = ref(false);

watch(msg, () => {
  ack.value = false;
  successful.value = isSuccess.value;
})

</script>

<template>
  <div
    :class="['message-box', successful ? 'message-box--success' : 'message-box--failed']"
    v-show="msg && !ack"
    @click="ack = true">
    <p class="content">{{ msg }}</p>
  </div>
</template>

<style scoped>
.message-box {
  min-width: 0;
  display: flex;
  border-radius: 4px;
  font-family: system-ui, -apple-system, sans-serif;
  align-items: center;
  justify-content: center;
  padding-left: 7px;
  padding-right: 7px;
  background-color: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #f87171;
}

.message-box--failed {
  background-color: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #f87171;
}

.message-box--success {
  background-color: rgba(122, 239, 68, 0.2);
  border: 1px solid rgba(122, 239, 68, 0.3);
  color: #7aef44;
}

.content {
  min-width: 0;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>