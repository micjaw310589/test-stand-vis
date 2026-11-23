<script setup>
import Button from './base/Button.vue';

function openDownloadWindow() {
  window.api.openWindow('/download');
}
</script>

<template>
  <Button @click="openDownloadWindow()">Download files</Button>
</template>