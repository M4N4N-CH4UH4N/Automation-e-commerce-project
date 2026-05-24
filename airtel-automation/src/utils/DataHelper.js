'use strict';
const fs   = require('fs');
const path = require('path');

const DATA_FILE = path.resolve(__dirname, '../../testdata/airtel-testdata.json');

class DataHelper {
  static #data = null;

  static load() {
    if (!DataHelper.#data) {
      DataHelper.#data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
    return DataHelper.#data;
  }

  static get(keyPath) {
    const parts = keyPath.split('.');
    let cur = DataHelper.load();
    for (const p of parts) {
      if (cur == null) return undefined;
      cur = cur[p];
    }
    return cur;
  }

  static validMobiles()   { return DataHelper.get('validMobileNumbers'); }
  static invalidMobiles() { return DataHelper.get('invalidMobileNumbers'); }
  static pageContent()    { return DataHelper.get('pageContent'); }
  static seoData()        { return DataHelper.get('seoData'); }
  static performance()    { return DataHelper.get('performance'); }
}

module.exports = DataHelper;
