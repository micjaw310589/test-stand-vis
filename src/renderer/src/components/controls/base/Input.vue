<script setup>

defineOptions({
  inheritAttrs: false,
});

defineProps({
  label: {
    type: String,
    default: ''
  }
});

const model = defineModel({type: [String, Number]});

</script>


<template>

  <div class="input-group">
    <label v-if="label">{{ label }}</label>
    <input
      v-bind="$attrs"
      v-model="model"
      >
  </div>

</template>


<style scoped>

.input-group {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
    gap: 12px;
}

.input-group label {
    flex: 0 0 85px;
    font-size: 14px;
    font-weight: 500;
    color: #a1a1aa;
}

.input-group input {
    flex: 1;
    min-width: 0;
    box-sizing: border-box;
    background-color: #27272a;
    color: #f4f4f5;
    border: 1px solid #3f3f46;
    padding: 8px 12px;
    border-radius: 2px;
    font-size: 14px;
    transition: border-color 0.2s;
}

.input-group input:focus {
    outline: none;
    border-color: #3b82f6;
}

</style>