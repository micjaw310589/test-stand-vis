import { reactive, ref } from "vue";

const timeElapsed = ref(250);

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
      const val_str = record.split('=')[1];
      const val = parseInt(val_str, 16);
      dataArr.push(val);
    }

    if (dataArr.length < 14) {
      continue;
    }

    thermo_ch1_0x11.push([timeElapsed.value, dataArr[0]]);
    thermo_ch2_0x12.push([timeElapsed.value, dataArr[1]]);
    thermo_ch3_0x13.push([timeElapsed.value, dataArr[2]]);
    force1_ch1_0x21.push([timeElapsed.value, dataArr[3]]);
    force1_ch2_0x22.push([timeElapsed.value, dataArr[4]]);
    force1_ch3_0x23.push([timeElapsed.value, dataArr[5]]);
    force1_ch4_0x24.push([timeElapsed.value, dataArr[6]]);
    force2_ch5_0x31.push([timeElapsed.value, dataArr[7]]);
    force2_ch6_0x32.push([timeElapsed.value, dataArr[8]]);
    force2_ch7_0x33.push([timeElapsed.value, dataArr[9]]);
    force2_ch8_0x34.push([timeElapsed.value, dataArr[10]]);
    internal_adc_ch1_0x41.push([timeElapsed.value, dataArr[11]]);
    internal_adc_ch2_0x42.push([timeElapsed.value, dataArr[12]]);
    internal_adc_ch3_0x43.push([timeElapsed.value, dataArr[13]]);

    timeElapsed.value = timeElapsed.value + 250;
  }
  
  buffer.length = 0;
}
