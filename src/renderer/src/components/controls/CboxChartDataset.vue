<script setup>
import { onMounted, ref } from 'vue';
import { datasetsDict } from '../../services/chartService';

const emit = defineEmits(['selectedDataset']);
const selectedDataset = ref(datasetsDict.get("Force1_ch1"));

function emitData() {
  console.log("emitData called!");
  emit('selectedDataset', selectedDataset.value);
}

onMounted(emitData);
</script>

<template>

  <select
    id="set-chart-dataset"
    v-model="selectedDataset"
    @change="emitData">

    <option 
      v-for="[key, datasetArray] in datasetsDict" 
      :key="key" 
      :value="datasetArray" >
      {{ key }}
    </option>
    
  </select>

</template>