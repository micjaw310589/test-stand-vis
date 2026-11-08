import { reactive } from "vue";

export const thermo_ch1_0x11 = reactive([]);
export const thermo_ch2_0x12 = reactive([]);
export const thermo_ch3_0x13 = reactive([]);
export const force1_ch1_0x21 = reactive([]);
export const force1_ch2_0x22 = reactive([]);
export const force1_ch3_0x23 = reactive([]);
export const force1_ch4_0x24 = reactive([]);
export const force2_ch5_0x31 = reactive([]);
export const force2_ch6_0x32 = reactive([]);
export const force2_ch7_0x33 = reactive([]);
export const force2_ch8_0x34 = reactive([]);
export const internal_adc_ch1_0x41 = reactive([]);
export const internal_adc_ch2_0x42 = reactive([]);
export const internal_adc_ch3_0x43 = reactive([]);

export function parseData(buffer){

  if (buffer.length < 1) {
    return;
  }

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
      dataArr.push(record.split('=')[1]);
    }

    if (dataArr.length < 14) {
      continue;
    }

    thermo_ch1_0x11.push(parseFloat(dataArr[0], 16));
    thermo_ch2_0x12.push(parseFloat(dataArr[1], 16));
    thermo_ch3_0x13.push(parseFloat(dataArr[2], 16));
    force1_ch1_0x21.push(parseFloat(dataArr[3], 16));
    force1_ch2_0x22.push(parseFloat(dataArr[4], 16));
    force1_ch3_0x23.push(parseFloat(dataArr[5], 16));
    force1_ch4_0x24.push(parseFloat(dataArr[6], 16));
    force2_ch5_0x31.push(parseFloat(dataArr[7], 16));
    force2_ch6_0x32.push(parseFloat(dataArr[8], 16));
    force2_ch7_0x33.push(parseFloat(dataArr[9], 16));
    force2_ch8_0x34.push(parseFloat(dataArr[10], 16));
    internal_adc_ch1_0x41.push(parseFloat(dataArr[11], 16));
    internal_adc_ch2_0x42.push(parseFloat(dataArr[12], 16));
    internal_adc_ch3_0x43.push(parseFloat(dataArr[13], 16));
  }
  
  buffer.length = 0;
}
