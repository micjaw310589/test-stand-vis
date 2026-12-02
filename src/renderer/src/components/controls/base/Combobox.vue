<script setup>

const emit = defineEmits(['change']);
const model = defineModel({type: [String, Number]});

function handleChange(event) {
  const value = event.target.value;
  emit('change', value);
}

</script>

<template>
  
  <select v-model="model" @change="handleChange">
    <slot/>
  </select>

</template>

<style scoped>

select {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  background-color: #27272a;
  color: #f4f4f5;
  border: 1px solid #3f3f46;
  padding: 7px 10px;
  border-radius: 2px;
  font-size: 13px;
  transition: border-color 0.2s;
}

select:focus {
  outline: none;
  border-color: #3b82f6;
}

</style>