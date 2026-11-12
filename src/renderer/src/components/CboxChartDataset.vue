<script setup>
import { ref } from 'vue';
import {
  force1_ch1_0x21,
  force1_ch2_0x22,
  force1_ch3_0x23,
  force1_ch4_0x24,
  force2_ch5_0x31,
  force2_ch6_0x32,
  force2_ch7_0x33,
  force2_ch8_0x34,
  internal_adc_ch1_0x41,
  internal_adc_ch2_0x42,
  internal_adc_ch3_0x43,
  thermo_ch1_0x11,
  thermo_ch2_0x12,
  thermo_ch3_0x13
} from '../store/chartDataStore';


const functions_dict = {      // functions dih 🥀
  force1_ch1_0x21: "Force1_ch1",
  force1_ch2_0x22: "Force1_ch2",
  force1_ch3_0x23: "Force1_ch3",
  force1_ch4_0x24: "Force1_ch4",
  force2_ch5_0x31: "Force2_ch5",
  force2_ch6_0x32: "Force2_ch6",
  force2_ch7_0x33: "Force2_ch7",
  force2_ch8_0x34: "Force2_ch8",
  thermo_ch1_0x11: "Thermo_ch1",
  thermo_ch2_0x12: "Thermo_ch2",
  thermo_ch3_0x13: "Thermo_ch3",
  internal_adc_ch1_0x41: "ADC_ch1",
  internal_adc_ch2_0x42: "ADC_ch2",
  internal_adc_ch3_0x43: "ADC_ch3",
};

const keys = Object.keys(functions_dict);
const selected = ref(keys[0]);

</script>

<template>

  <select name="chart-dataset" id="chart-dataset" :value="selected">
    <option v-for="(key, value) in functions_dict" :value="value">
      {{ key }}
    </option>
  </select>

</template>