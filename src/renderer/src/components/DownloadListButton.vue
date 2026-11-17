<script setup>
function openDownloadWindow() {
  window.api.openWindow('/download');
}
</script>

<template>
  <button @click="openDownloadWindow()">Download files</button>
</template>