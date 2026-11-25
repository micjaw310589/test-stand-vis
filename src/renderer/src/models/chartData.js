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
}