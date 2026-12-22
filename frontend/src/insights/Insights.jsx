function Insights({ aiText, isAiLoading, simulateAI }) {
  return (
    <div style={{ maxWidth: '680px' }}>
      <div className="page-title">AI <span>Insights</span></div>
      <div className="ai-box">
        <div className="ai-header"><div className="ai-dot"></div><div className="ai-title">Financial Intelligence</div></div>
        <div className="ai-content" style={{ opacity: isAiLoading ? 0.7 : 1 }}>{aiText}</div>
        <button className="btn-ai" onClick={() => simulateAI("Analyze my data")} disabled={isAiLoading}>✦ Analyze My Finances</button>
      </div>
      <div className="section-label">Quick Questions</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {['How can I save more money?', 'What are my biggest expenses?', 'Am I spending too much on food?', 'Give me a savings plan'].map(q => (
          <button key={q} className="btn-ai" onClick={() => simulateAI(q)}>{q}</button>
        ))}
      </div>
    </div>
  );
}

export default Insights;
