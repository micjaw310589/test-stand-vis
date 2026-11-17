<script setup>
import { ref } from 'vue';
import HttpClient from '../models/httpClient';

const content = ref(null);
const resp = ref(null);

async function getFileList() {
  resp.value = await HttpClient.get('http://localhost:5000/download');
  content.value = resp.value.data;
}

</script>

<template>
  <button @click="getFileList()">Download files</button>
  <div v-if="resp && resp.ok">{{ content }}</div>
</template>