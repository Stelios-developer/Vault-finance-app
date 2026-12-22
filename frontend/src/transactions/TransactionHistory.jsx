import { iconMap } from '../shared/icons.js';
import { fmtMoney } from '../shared/format.js';

function TransactionHistory({ transactions, historyFilter, setHistoryFilter, deleteTransaction }) {
  return (
    <div>
      <div className="page-title">Transaction <span>History</span></div>
      <div className="tab-row">
        <button className={`tab ${historyFilter === 'all' ? 'active' : ''}`} onClick={() => setHistoryFilter('all')}>All</button>
        <button className={`tab ${historyFilter === 'income' ? 'active' : ''}`} onClick={() => setHistoryFilter('income')}>Income</button>
        <button className={`tab ${historyFilter === 'expense' ? 'active' : ''}`} onClick={() => setHistoryFilter('expense')}>Expenses</button>
      </div>
      {transactions.filter(t => historyFilter === 'all' || t.category_type === historyFilter).map(t => (
        <div key={t.id} className="tx-item">
          <div className="tx-left">
            <div className="tx-icon" style={{ background: t.category_type === 'income' ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)' }}>{iconMap[t.icon] || iconMap.default}</div>
            <div className="tx-info">
              <div className="tx-name">{t.description || t.category_name}</div>
              <div className="tx-cat">{t.category_name} · {new Date(t.date).toLocaleDateString('el-GR')}</div>
            </div>
          </div>
          <div className="tx-right">
            <span className={`tx-amount ${t.category_type}`}>{t.category_type === 'expense' ? '-' : '+'}{fmtMoney(t.amount / 100)}</span>
            <button className="btn-danger" onClick={() => deleteTransaction(t.id)}>✕</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionHistory;
