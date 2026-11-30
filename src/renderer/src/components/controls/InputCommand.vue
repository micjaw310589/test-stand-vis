<script setup>
import Input from './base/Input.vue'

defineOptions({
  inheritAttrs: false
})

const model = defineModel({ type: [String, Number] })
</script>

<template>
  <Input
    v-model="model"
    v-bind="$attrs"
    class="command-input"
  />
</template>

<style scoped>
:deep(input.command-input) {
  padding: 7px 10px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  color: #a1a1aa;
  transition: border-color 0.2s, color 0.2s;
}

:deep(input.command-input:focus) {
  color: #f4f4f5;
}
</style>