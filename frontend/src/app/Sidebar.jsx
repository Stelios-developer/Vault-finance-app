function Sidebar({ activeTab, setActiveTab }) {
  return (
    <nav className="sidebar">
      <div className="logo">Vault<span>.</span></div>
      <button className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><span className="nav-icon">◈</span> Dashboard</button>
      <button className={`nav-btn ${activeTab === 'add' ? 'active' : ''}`} onClick={() => setActiveTab('add')}><span className="nav-icon">＋</span> Add Transaction</button>
      <button className={`nav-btn ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}><span className="nav-icon">≡</span> History</button>
      <button className={`nav-btn ${activeTab === 'charts' ? 'active' : ''}`} onClick={() => setActiveTab('charts')}><span className="nav-icon">◎</span> Analytics</button>
      <button className={`nav-btn ${activeTab === 'budget' ? 'active' : ''}`} onClick={() => setActiveTab('budget')}><span className="nav-icon">◉</span> Budgets</button>
      <button className={`nav-btn ${activeTab === 'ai' ? 'active' : ''}`} onClick={() => setActiveTab('ai')}><span className="nav-icon">✦</span> AI Insights</button>
      <div className="sidebar-footer">Vault Finance Manager</div>
    </nav>
  );
}

export default Sidebar;
