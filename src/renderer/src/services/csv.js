import Papa from 'papaparse';

export function exportCSV(arrays, filename = 'charts.csv') {

  const csvBlocks = arrays.map(({title, data}) => {
    const block = Papa.unparse(data, {
      delimiter: ';',
      header: true
    })

    return `${title}\r\n${block}`;
  });

  const fullCsv = '\uFEFF' + csvBlocks.join('\r\n\r\n\r\n');
  // downloadCSV(fullCsv, filename);
}

