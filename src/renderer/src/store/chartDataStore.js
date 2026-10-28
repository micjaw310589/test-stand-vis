import WebSocketClient from '../models/websocketClient.js'
import { rawDataBuffer } from '../models/websocketClient.js'


export const thermo_ch1_0x11 = [];
export const thermo_ch2_0x12 = [];
export const thermo_ch3_0x13 = [];
export const force1_ch1_0x21 = [];
export const force1_ch2_0x22 = [];
export const force1_ch3_0x23 = [];
export const force1_ch4_0x24 = [];
export const force2_ch5_0x31 = [];
export const force2_ch6_0x32 = [];
export const force2_ch7_0x33 = [];
export const force2_ch8_0x34 = [];
export const internal_adc_ch1_0x41 = [];
export const internal_adc_ch2_0x42 = [];
export const internal_adc_ch3_0x43 = [];

export function parseData(){

  if (rawDataBuffer.length < 1) {
    return;
  }

  for (const data in rawDataBuffer) {

    const recordArr = data.split(' ');
    if (recordArr > 1) {
      recordArr.splice(0, 1);   // remove 'DATA'
    }

    // sort ASC by ID
    recordArr.sort((a, b) => a.split('=')[0] - b.split('=')[0]);

    // create array with values only
    const dataArr = []
    for (const record in recordArr) {
      dataArr.push(record.split('=')[1]);
    }

    if (dataArr.length < 14) {
      return;
    }

    thermo_ch1_0x11.push(dataArr[0]);
    thermo_ch2_0x12.push(dataArr[1]);
    thermo_ch3_0x13.push(dataArr[2]);
    force1_ch1_0x21.push(dataArr[3]);
    force1_ch2_0x22.push(dataArr[4]);
    force1_ch3_0x23.push(dataArr[5]);
    force1_ch4_0x24.push(dataArr[6]);
    force2_ch5_0x31.push(dataArr[7]);
    force2_ch6_0x32.push(dataArr[8]);
    force2_ch7_0x33.push(dataArr[9]);
    force2_ch8_0x34.push(dataArr[10]);
    internal_adc_ch1_0x41.push(dataArr[11]);
    internal_adc_ch2_0x42.push(dataArr[12]);
    internal_adc_ch3_0x43.push(dataArr[13]);
  }
}
