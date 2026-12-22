function AddTransaction({ categories, txType, setTxType, amount, setAmount, description, setDescription, categoryId, setCategoryId, handleSubmit }) {
  return (
    <div style={{ maxWidth: '520px' }}>
      <div className="page-title">New <span>Transaction</span></div>
      <div className="form-card">
        <div className="tab-row">
          <button className={`tab ${txType === 'expense' ? 'active' : ''}`} onClick={() => setTxType('expense')}>Expense</button>
          <button className={`tab ${txType === 'income' ? 'active' : ''}`} onClick={() => setTxType('income')}>Income</button>
        </div>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="field full">
            <label>Amount (€)</label>
            <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
          </div>
          <div className="field full">
            <label>Description</label>
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What was this for?" />
          </div>
          <div className="field">
            <label>Category</label>
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              {categories.filter(c => c.type === txType).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Date</label>
            <input type="date" id="txDate" defaultValue={new Date().toISOString().split('T')[0]} />
          </div>
          <div className="field full" style={{ marginTop: '14px' }}>
            <button type="submit" className="btn-primary">Save Transaction</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTransaction;
