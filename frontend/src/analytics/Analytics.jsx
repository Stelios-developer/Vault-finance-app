import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, LineChart, Line, XAxis, YAxis } from 'recharts';

const CHART_COLORS = ['#c9a84c', '#60a5fa', '#4ade80', '#f87171', '#a78bfa', '#fb923c'];

function Analytics({ pieDataExpense, trendData }) {
  return (
    <div>
      <div className="page-title">Spending <span>Analytics</span></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div className="chart-wrap">
          <div className="chart-title">Expenses by Category</div>
          <div style={{ height: '260px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieDataExpense} cx="50%" cy="50%" innerRadius={70} outerRadius={100} dataKey="value" stroke="none">
                  {pieDataExpense.map((entry, index) => <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#22223a', border: 'none', borderRadius: '8px', color: '#fff' }} formatter={(val) => `€${val.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="chart-wrap">
          <div className="chart-title">Top Categories (Bar)</div>
          <div style={{ height: '260px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pieDataExpense.slice(0, 5)}>
                <XAxis dataKey="name" stroke="#5a5840" tick={{ fill: '#9b9880', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#22223a' }} contentStyle={{ background: '#22223a', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="value" fill="#c9a84c" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="chart-wrap">
        <div className="chart-title">Monthly Trend</div>
        <div style={{ height: '220px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <XAxis dataKey="month" stroke="#5a5840" tick={{ fill: '#9b9880', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis stroke="#5a5840" tick={{ fill: '#9b9880', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v)=>`€${v}`} />
              <Tooltip contentStyle={{ background: '#22223a', border: 'none', borderRadius: '8px', color: '#fff' }} />
              <Line type="monotone" dataKey="income" stroke="#4ade80" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="expense" stroke="#f87171" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
