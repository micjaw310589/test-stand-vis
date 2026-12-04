import { reactive } from "vue";
import ChartData from "../models/chartData";

export const charts = reactive({
  thermo_ch1_0x11: new ChartData(),
  thermo_ch2_0x12: new ChartData(),
  thermo_ch3_0x13: new ChartData(),
  force1_ch1_0x21: new ChartData(),
  force1_ch2_0x22: new ChartData(),
  force1_ch3_0x23: new ChartData(),
  force1_ch4_0x24: new ChartData(),
  force2_ch5_0x31: new ChartData(),
  force2_ch6_0x32: new ChartData(),
  force2_ch7_0x33: new ChartData(),
  force2_ch8_0x34: new ChartData(),
  internal_adc_ch1_0x41: new ChartData(),
  internal_adc_ch2_0x42: new ChartData(),
  internal_adc_ch3_0x43: new ChartData(),
});

export function resetAllCharts() {
  for (const value of Object.values(charts)) {
    value.reset();
  }
}

export function parseData(buffer){

  if (buffer.length < 1) {
    return;
  }

  const chartList = Object.values(charts);

  for (const data of buffer) {

    const recordArr = data.split(' ');
    if (recordArr.length > 1) {
      recordArr.splice(0, 1);   // remove 'DATA'
    }

    // sort ASC by ID
    recordArr.sort((a, b) => a.split('=')[0] - b.split('=')[0]);

    // create array with values only
    const dataArr = []
    for (const record of recordArr) {
      const val_str = record.split('=')[1];
      const val = parseInt(val_str, 16);
      dataArr.push(val);
    }

    if (dataArr.length < chartList.length) {
      continue;
    }

    for (let i = 0; i < chartList.length; i++) {
      chartList[i].push([chartList[i].timeElapsed, dataArr[i]]);
      chartList[i].incrementTime();
    }
  }
  
  buffer.length = 0;
}
