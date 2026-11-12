import { reactive, ref } from "vue";
import WSClient from "../models/wsClient";
import * as dataStore from "../store/chartDataStore";

export const client = reactive(
  new WSClient(dataStore.parseData)
);

export const datasetsDict = new Map([
  ["Force1_ch1", dataStore.force1_ch1_0x21],
  ["Force1_ch2", dataStore.force1_ch2_0x22],
  ["Force1_ch3", dataStore.force1_ch3_0x23],
  ["Force1_ch4", dataStore.force1_ch4_0x24],
  ["Force2_ch5", dataStore.force2_ch5_0x31],
  ["Force2_ch6", dataStore.force2_ch6_0x32],
  ["Force2_ch7", dataStore.force2_ch7_0x33],
  ["Force2_ch8", dataStore.force2_ch8_0x34],
  ["Thermo_ch1", dataStore.thermo_ch1_0x11],
  ["Thermo_ch2", dataStore.thermo_ch2_0x12],
  ["Thermo_ch3", dataStore.thermo_ch3_0x13],
  ["ADC_ch1", dataStore.internal_adc_ch1_0x41],
  ["ADC_ch2", dataStore.internal_adc_ch2_0x42],
  ["ADC_ch3", dataStore.internal_adc_ch3_0x43],
]);   // datasets dih 🥀

export const selectedDataset = ref(datasetsDict.get("Force1_ch1"));
