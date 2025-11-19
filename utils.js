export function formatCurrency(value, currency = 'PHP') {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('en-PH', { style: 'currency', currency }).format(num);
}

export function totalInventoryValue(items = []) {
  return items.reduce((sum, it) => sum + (Number(it.qty) || 0) * (Number(it.price) || 0), 0);
}

export function exportItemsToCSV(items = [], filename = 'inventory.csv') {
  if (!items || items.length === 0) return;
  const keys = ['id','name','qty','price'];
  const lines = [keys.join(',')];
  for (const it of items) {
    const row = keys.map(k => {
      const v = it[k] == null ? '' : String(it[k]);
      // escape quotes
      return '"' + v.replace(/"/g, '""') + '"';
    });
    lines.push(row.join(','));
  }
  const csv = lines.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  if (navigator.msSaveBlob) { // IE 10+
    navigator.msSaveBlob(blob, filename);
  } else {
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

export function sortItems(items = [], key = 'name', direction = 'asc') {
  const copy = [...items];
  copy.sort((a, b) => {
    const va = a[key];
    const vb = b[key];
    if (typeof va === 'number' && typeof vb === 'number') return va - vb;
    return String(va).localeCompare(String(vb), undefined, { numeric: true });
  });
  if (direction === 'desc') copy.reverse();
  return copy;
}
