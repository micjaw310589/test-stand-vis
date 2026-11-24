export default class ChartData {
  _data = [];
  _interval = 250;

  constructor(data = [], interval = 250) {
    this.data = data;
    this.interval = interval;
    this.timeElapsed = 0;
  }

  get data() {
    return this._data;
  }

  set data(data) {
    if (!Array.isArray(data)) return;
    this._data = data;
  }

  get interval() {
    return this._interval;
  }

  set interval(interval) {
    if (typeof interval !== 'number' || Number.isNaN(interval) || interval < 100 || interval > 3000) {
      return;
    }
    this._interval = interval;
  }

  reset() {
    this._data.length = 0;
    this.timeElapsed = 0;
  }

  push(val) {
    this._data.push(val);
  }

  incrementTime() {
    this.timeElapsed += this._interval;
  }
}