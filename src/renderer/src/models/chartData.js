import Papa from "papaparse";

export default class ChartData {
  _data = [];
  _interval = 250;
  _timeElapsed = 0;

  constructor(data = []) {
    this.data = data;
  }

  get data() {
    return this._data;
  }

  set data(data) {
    if (!Array.isArray(data)) return;
    this._data = data;
  }

  get timeElapsed() {
    return this._timeElapsed;
  }

  reset() {
    this._data.length = 0;
    this._timeElapsed = 0;
  }

  push(val) {
    this._data.push(val);
  }

  incrementTime() {
    this._timeElapsed += this._interval;
  }

  toCsv(valueHeader = 'Wartość') {
    const format = (v) => String(v ?? '').replace('.', ',');

    return Papa.unparse(
      {
        fields: ['Czas [s]', valueHeader],
        data: this._data.map(([x, y]) => [format(x / 1000), format(y)]),
      },
      {
        delimiter: ';',
        newline: '\r\n',
      }
    );
  }
}