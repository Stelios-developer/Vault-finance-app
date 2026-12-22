import { useState, useEffect, useMemo } from 'react';
import Sidebar from './Sidebar.jsx';
import Dashboard from '../dashboard/Dashboard.jsx';
import AddTransaction from '../transactions/AddTransaction.jsx';
import TransactionHistory from '../transactions/TransactionHistory.jsx';
import Analytics from '../analytics/Analytics.jsx';
import Budgets from '../budgets/Budgets.jsx';
import Insights from '../insights/Insights.jsx';
import './App.css';

function App() {
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [txType, setTxType] = useState('expense');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [historyFilter, setHistoryFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  
  // AI State
  const [aiText, setAiText] = useState('Click the button below to get a personalized AI analysis of your finances.');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchCategories(), fetchTransactions(), fetchBudgets()]);
      setLoading(false);
    };
    loadData();
  }, []);

  useEffect(() => {
    if (categories.length > 0) {
      const filtered = categories.filter(c => c.type === txType);
      if (filtered.length > 0) {
        setCategoryId(filtered[0].id);
      }
    }
  }, [txType, categories]);

  // --- BACKEND FETCHING (Kept exactly as your Node.js needs it) ---
  const fetchCategories = () => fetch('http://localhost:5000/categories').then(r => r.json()).then(data => {
    setCategories(data);
    if(data.length > 0) {
      const exps = data.filter(c => c.type === 'expense');
      if(exps.length > 0) setCategoryId(exps[0].id);
    }
  });
  const fetchTransactions = () => fetch('http://localhost:5000/transactions').then(r => r.json()).then(setTransactions);
  const fetchBudgets = () => fetch('http://localhost:5000/budgets').then(r => r.json()).then(setBudgets);

  // --- CALCULATIONS ---
  const totalIncome = transactions.filter(t => t.category_type === 'income').reduce((acc, t) => acc + t.amount / 100, 0);
  const totalExpense = transactions.filter(t => t.category_type === 'expense').reduce((acc, t) => acc + t.amount / 100, 0);
  const totalBalance = totalIncome - totalExpense;

  const getMonthTransactions = () => {
    const now = new Date();
    return transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
  };
  const monthTx = getMonthTransactions();
  const monthInc = monthTx.filter(t => t.category_type === 'income').reduce((a, t) => a + t.amount / 100, 0);
  const monthExp = monthTx.filter(t => t.category_type === 'expense').reduce((a, t) => a + t.amount / 100, 0);

  // --- CHART DATA PREP ---
  const pieDataExpense = Object.values(transactions.filter(t => t.category_type === 'expense').reduce((acc, t) => {
    if (!acc[t.category_name]) acc[t.category_name] = { name: t.category_name, value: 0 };
    acc[t.category_name].value += t.amount / 100;
    return acc;
  }, {})).sort((a,b) => b.value - a.value);

  const trendData = useMemo(() => {
    const months = {};
    transactions.forEach(t => {
      const d = new Date(t.date);
      const key = `${d.toLocaleString('en', { month: 'short' })} ${d.getFullYear().toString().substr(-2)}`;
      if (!months[key]) months[key] = { month: key, income: 0, expense: 0, sortKey: `${d.getFullYear()}-${String(d.getMonth()).padStart(2,'0')}` };
      if (t.category_type === 'income') months[key].income += t.amount / 100;
      else months[key].expense += t.amount / 100;
    });
    return Object.values(months).sort((a, b) => a.sortKey.localeCompare(b.sortKey)).slice(-6);
  }, [transactions]);

  // --- ACTIONS ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return alert("Please enter an amount!");
    fetch('http://localhost:5000/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category_id: categoryId, amount: parseFloat(amount), description, date: document.getElementById('txDate').value })
    }).then(() => {
      fetchTransactions(); setAmount(''); setDescription(''); setActiveTab('history');
    });
  };

  const deleteTransaction = (id) => {
    if (window.confirm("Delete this transaction?")) {
      fetch(`http://localhost:5000/transactions/${id}`, { method: 'DELETE' }).then(() => fetchTransactions());
    }
  };

  const saveBudget = (catId, amt) => {
    if (!amt) return;
    fetch('http://localhost:5000/budgets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category_id: catId, budget_amount: parseFloat(amt) })
    }).then(() => fetchBudgets());
  };

  const simulateAI = (question) => {
    setIsAiLoading(true);
    setAiText('Analyzing your financial data...');
    setTimeout(() => {
      setAiText(`Based on your data:\n- You have a net balance of €${totalBalance.toFixed(2)}.\n- Your highest spending category is typically ${pieDataExpense[0]?.name || 'N/A'}.\n- To improve, consider setting stricter budgets in the Budgets tab and limiting impulse purchases.\n\n(Note: This is a simulated local AI response to: "${question}")`);
      setIsAiLoading(false);
    }, 1500);
  };

  if (loading) return <div style={{display:'flex', height:'100vh', alignItems:'center', justifyContent:'center', color:'var(--gold2)'}}>Loading Vault...</div>;

  return (
    <div className="app">
      {/* SIDEBAR */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* MAIN CONTENT */}
      <main className="main">
        
        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <Dashboard
            transactions={transactions}
            totalBalance={totalBalance}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            monthInc={monthInc}
            monthExp={monthExp}
            deleteTransaction={deleteTransaction}
          />
        )}

        {/* ADD TRANSACTION */}
        {activeTab === 'add' && (
          <AddTransaction
            categories={categories}
            txType={txType}
            setTxType={setTxType}
            amount={amount}
            setAmount={setAmount}
            description={description}
            setDescription={setDescription}
            categoryId={categoryId}
            setCategoryId={setCategoryId}
            handleSubmit={handleSubmit}
          />
        )}

        {/* HISTORY */}
        {activeTab === 'history' && (
          <TransactionHistory
            transactions={transactions}
            historyFilter={historyFilter}
            setHistoryFilter={setHistoryFilter}
            deleteTransaction={deleteTransaction}
          />
        )}

        {/* ANALYTICS (Using your existing Recharts, styled for Vault) */}
        {activeTab === 'charts' && (
          <Analytics
            pieDataExpense={pieDataExpense}
            trendData={trendData}
          />
        )}

        {/* BUDGETS */}
        {activeTab === 'budget' && (
          <Budgets
            categories={categories}
            budgets={budgets}
            monthTx={monthTx}
            saveBudget={saveBudget}
          />
        )}

        {/* AI INSIGHTS */}
        {activeTab === 'ai' && (
          <Insights
            aiText={aiText}
            isAiLoading={isAiLoading}
            simulateAI={simulateAI}
          />
        )}
      </main>
    </div>
  );
}

export default App;
