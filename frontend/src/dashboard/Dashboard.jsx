import { iconMap } from '../shared/icons.js';
import { fmtMoney } from '../shared/format.js';

function Dashboard({ transactions, totalBalance, totalIncome, totalExpense, monthInc, monthExp, deleteTransaction }) {
  return (
    <div>
      <div className="page-title">Dashboard <span>Overview</span></div>
      <div className="balance-hero">
        <div className="balance-label">Total Balance</div>
        <div className={`balance-amount ${totalBalance >= 0 ? 'pos' : 'neg'}`}>{fmtMoney(totalBalance)}</div>
        <div className="balance-sub">{transactions.length} transactions recorded</div>
      </div>
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Total Income</div>
          <div className="stat-val green">{fmtMoney(totalIncome)}</div>
          <div className="stat-sub">All time</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Expenses</div>
          <div className="stat-val red">{fmtMoney(totalExpense)}</div>
          <div className="stat-sub">All time</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">{new Date().toLocaleDateString('en', { month: 'long', year: 'numeric' })}</div>
          <div className={`stat-val ${monthInc - monthExp >= 0 ? 'green' : 'red'}`}>{fmtMoney(monthInc - monthExp)}</div>
          <div className="stat-sub">Net this month</div>
        </div>
      </div>
      <div className="section-label">Recent Transactions</div>
      {transactions.slice(0, 5).map(t => (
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

export default Dashboard;
