import { reactive } from "vue";
import WSClient from "../models/wsClient";
import { charts, parseData } from "../store/chartDataStore";
import { messageHandler } from "./messageHandler";

export const client = reactive(new WSClient(
  parseData,
  messageHandler
));

export const datasetsDict = new Map([
  ["Thermo ch. 1", charts.thermo_ch1_0x11.data],
  ["Thermo ch. 2", charts.thermo_ch2_0x12.data],
  ["Thermo ch. 3", charts.thermo_ch3_0x13.data],
  ["Force1 ch. 1", charts.force1_ch1_0x21.data],
  ["Force1 ch. 2", charts.force1_ch2_0x22.data],
  ["Force1 ch. 3", charts.force1_ch3_0x23.data],
  ["Force1 ch. 4", charts.force1_ch4_0x24.data],
  ["Force2 ch. 5", charts.force2_ch5_0x31.data],
  ["Force2 ch. 6", charts.force2_ch6_0x32.data],
  ["Force2 ch. 7", charts.force2_ch7_0x33.data],
  ["Force2 ch. 8", charts.force2_ch8_0x34.data],
  ["ADC ch. 1",    charts.internal_adc_ch1_0x41.data],
  ["ADC ch. 2",    charts.internal_adc_ch2_0x42.data],
  ["ADC ch. 3",    charts.internal_adc_ch3_0x43.data],
]);   // datasets dih 🥀