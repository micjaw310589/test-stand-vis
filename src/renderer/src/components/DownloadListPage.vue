<script setup>
import { ref, onMounted } from 'vue';
import HttpClient from '../models/httpClient';

const htmlContent = ref('');
const error = ref(null);

onMounted(async () => {
  try {
    const response = await HttpClient.get('http://localhost:5000/download');
    if (response.ok) {
      htmlContent.value = response.data;
    } else {
      error.value = `Błąd serwera: ${response.status}`;
    }
  } catch (err) {
    error.value = 'Nie udało się pobrać strony.';
  }
});
</script>

<template>
  <p v-if="error">{{ error }}</p>
  <iframe
    v-else-if="htmlContent"
    :srcdoc="htmlContent"
    style="width: 100%; height: 100vh; border: none; display: block;"
  />
  <p v-else>Ładowanie strony...</p>
</template>