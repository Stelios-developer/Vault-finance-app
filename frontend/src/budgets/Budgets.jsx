import { iconMap } from '../shared/icons.js';
import { fmtMoney } from '../shared/format.js';

function Budgets({ categories, budgets, monthTx, saveBudget }) {
  return (
    <div style={{ maxWidth: '600px' }}>
      <div className="page-title">Monthly <span>Budgets</span></div>
      <div className="form-card" style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '14px', color: 'var(--text2)', marginBottom: '16px', fontWeight: 500 }}>Set Budget Limits</div>
        <div className="form-grid">
          <div className="field">
            <label>Category</label>
            <select id="budgetCatSelect">
              {categories.filter(c => c.type === 'expense').map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Monthly Limit (€)</label>
            <input type="number" id="budgetAmtInput" placeholder="e.g. 500" step="10" />
          </div>
        </div>
        <button className="btn-primary" onClick={() => saveBudget(document.getElementById('budgetCatSelect').value, document.getElementById('budgetAmtInput').value)}>Set Budget</button>
      </div>
      <div className="section-label">Budget Tracking</div>
      {categories.filter(c => c.type === 'expense').map(cat => {
        const budgetObj = budgets.find(b => b.category_id === cat.id);
        const limit = budgetObj ? budgetObj.amount / 100 : 0;
        const spent = monthTx.filter(t => t.category_id === cat.id).reduce((a, t) => a + t.amount / 100, 0);
        if (!limit && !spent) return null;
        const pct = limit ? Math.min((spent / limit) * 100, 100) : 0;
        const over = limit && spent > limit;
        const barColor = over ? 'var(--red)' : pct > 75 ? 'var(--gold)' : 'var(--green)';

        return (
          <div key={cat.id} className="budget-item">
            <div className="budget-head">
              <div className="budget-name">{iconMap[cat.icon] || iconMap.default} {cat.name}</div>
              <div className="budget-nums">{fmtMoney(spent)} {limit ? ` / ${fmtMoney(limit)}` : ''}</div>
            </div>
            {limit ? (
              <>
                <div className="progress-bg"><div className="progress-fill" style={{ width: `${pct}%`, background: barColor }}></div></div>
                <div style={{ fontSize: '11px', color: over ? 'var(--red)' : 'var(--text3)', marginTop: '6px' }}>
                  {over ? `⚠ Over budget by ${fmtMoney(spent - limit)}` : `${(100 - pct).toFixed(0)}% remaining`}
                </div>
              </>
            ) : <div className="progress-bg"><div style={{ height: '6px', background: 'var(--surface3)' }}></div></div>}
          </div>
        );
      })}
    </div>
  );
}

export default Budgets;
