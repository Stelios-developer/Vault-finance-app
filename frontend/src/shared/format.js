export const fmtMoney = (v) => (v < 0 ? '−' : '') + '€' + Math.abs(v).toLocaleString('el-GR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
