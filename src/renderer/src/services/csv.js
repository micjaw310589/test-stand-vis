import Papa from 'papaparse';
import { toRaw } from 'vue';

function prepareCsvExport(chartsObj) {
  const rawCharts = toRaw(chartsObj)

  const csvBlocks = Object.entries(rawCharts).map(({title, data}) => {
    const block = Papa.unparse(data, {
      delimiter: ';',
      header: true
    })

    return `${title}\r\n${block}`;
  });

  const fullCsv = csvBlocks.join('\r\n\r\n\r\n');
  return fullCsv;
}

async function saveCsv(csv, filename = 'charts.csv'){
  try {
    const result = await window.api.saveCsv(csv, filename);
    if (result.saved) {
      alert(`Zapisano: ${result.filePath}`);
    }
  }
  catch (err) {
    alert(`Błąd zapisu: ${err.message}`);
  }
}

export async function exportCsv(arrays, filename = 'charts.csv') {
  const rawCsv = prepareCsvExport(arrays);
  await saveCsv(rawCsv, filename);
}