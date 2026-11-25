<script setup>
import { onMounted, ref } from 'vue';
import { datasetsDict } from '../../services/chartService';

const emit = defineEmits(['selectedDataset']);
const selectedKey = ref("Thermo ch. 1");

function emitData() {
  const dataset = datasetsDict.get(selectedKey.value);
  emit('selectedDataset', dataset, selectedKey.value);
}

onMounted(emitData);
</script>

<template>

  <select
    id="set-chart-dataset"
    v-model="selectedKey"
    @change="emitData">

    <option 
      v-for="[key] in datasetsDict" 
      :key="key" 
      :value="key" >
      {{ key }}
    </option>
    
  </select>

</template>