import React, { useState, useEffect, useCallback } from 'react';
import { getTasks, getAgents, getFinanceReal } from '../api';
import { FinanceDeskSkeleton } from '../components/LoadingSkeleton';

export default function FinanceDesk() {
  const [tasks, setTasks] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [pipeline, setPipeline] = useState(null);
  const [realCost, setRealCost] = useState(null);

  const fetchFull = useCallback(async () => {
    try {
      const API = '/api';
      const key = 'nodi-dev-key-2026';
      const h = { 'Content-Type': 'application/json', 'x-api-key': key };
      const [tasksRes, agentsRes, pipeRes, financeRes] = await Promise.all([
        getTasks(),
        getAgents(),
        fetch(`${API}/prospects/pipeline`, { headers: h }).then(r => r.json()),
        getFinanceReal(),
      ]);
      setTasks(tasksRes.data.data || []);
      setAgents(agentsRes.data.data || []);
      setPipeline(pipeRes.data || null);
      setRealCost(financeRes.data.data || null);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);
    } catch (err) {
      console.error('FinanceDesk fetch error:', err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFull();
    const interval = setInterval(fetchFull, 15000);
    return () => clearInterval(interval);
  }, [fetchFull]);

  if (loading) {
    return <FinanceDeskSkeleton />;
  }

  const agentCount = agents.length || 0;
  const doneTasks = tasks.filter(t => t.status === 'Done');

  // Real cost data from API
  const todayCost = realCost?.today_cost || 0;
  const weekCost = realCost?.week_cost || 0;
  const alltimeCost = realCost?.alltime_cost || 0;
  const realTotalTokens = realCost?.total_tokens || { prompt: 0, completion: 0, total: 0 };
  const perAgentCost = realCost?.per_agent || [];
  const mostExpensiveAgent = realCost?.most_expensive_agent || null;
  const recentCostTasks = realCost?.recent_tasks || [];

  // Calculate from real data
  const costPerTask = alltimeCost > 0 && doneTasks.length > 0 ? alltimeCost / doneTasks.length : 0.001;

  const humanMonthlyCost = 2750000;
  const proratedHumanCost = agentCount > 0 ? (humanMonthlyCost / 33) * agentCount : 0;
  const monthlySavings = proratedHumanCost - alltimeCost;

  const aiCosts = [
    { name: 'Commanders', count: Math.max(1, Math.floor(agentCount * 0.1)), unit: 700, dot: 'var(--accent-cyan)' },
    { name: 'Sales', count: Math.max(1, Math.floor(agentCount * 0.35)), unit: 500, dot: 'var(--accent-teal)' },
    { name: 'Research', count: Math.max(1, Math.floor(agentCount * 0.25)), unit: 500, dot: 'var(--accent-purple)' },
    { name: 'Engineering', count: Math.max(1, Math.floor(agentCount * 0.2)), unit: 600, dot: 'var(--accent-blue)' },
    { name: 'Support', count: Math.max(1, Math.floor(agentCount * 0.1)), unit: 400, dot: 'var(--accent-amber)' },
  ];
  const totalAllocated = aiCosts.reduce((sum, c) => sum + c.count, 0);
  aiCosts.forEach(c => {
    c.count = Math.round((c.count / totalAllocated) * agentCount);
    c.cost = `$${(c.count * c.unit).toLocaleString()}/mo`;
  });
  const totalAIActual = aiCosts.reduce((sum, c) => sum + parseInt(c.cost.replace(/[$,]/g, '')), 0);
  const totalHumanActual = proratedHumanCost;

  const comparison = [
    { role: 'Commander / Senior Manager', ai: '৳3,500/agent', human: '৳95,000/agent', savings: '96%' },
    { role: 'Sales / Outreach Executive', ai: '৳2,500/agent', human: '৳50,000/agent', savings: '95%' },
    { role: 'Research / Data Analyst', ai: '৳2,500/agent', human: '৳50,000/agent', savings: '95%' },
    { role: 'Software Engineer', ai: '৳3,000/agent', human: '৳60,000/agent', savings: '95%' },
    { role: 'Support / Service Staff', ai: '৳2,000/agent', human: '৳25,000/agent', savings: '92%' },
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const barData = dayNames.map((day, i) => {
    const dayTasks = doneTasks.filter(t => {
      if (!t.completed_at) return false;
      const d = new Date(t.completed_at);
      return d.getDay() === i;
    });
    const count = dayTasks.length;
    return { day, value: count, height: Math.min(85, Math.max(20, count * 15)), color: i < 5 ? (i % 2 === 0 ? 'var(--accent-cyan)' : 'var(--accent-teal)') : 'var(--accent-purple)' };
  });

  // Pipeline forecast
  const totalProspects = pipeline?.total || 0;
  const repliedProspects = (pipeline?.pipeline || [])
    .filter(s => ['contacted', 'qualified', 'proposal', 'negotiation'].includes(s.stage))
    .reduce((sum, s) => sum + s.count, 0);
  const expectedDemos = Math.round(repliedProspects * 0.4);
  const expectedCustomers = Math.round(expectedDemos * 0.3);
  const projectedMRR = expectedCustomers * 99;
  const projectedARR = projectedMRR * 12;

  return (
    <div className="shell-grid shell-grid--finance">
      {error && (
        <div className="error-toast">
          {error}
        </div>
      )}
      <main className="main-view" style={{ gridArea: 'main', overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="section-header">
          <div className="section-header__left">
            <div>
              <div className="section-label">Cost Analysis</div>
              <h1 className="section-header__title">Finance Desk</h1>
            </div>
            <span className="section-header__count">April 2026</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {lastUpdated && <span className="update-timestamp">↻ {lastUpdated}</span>}
          </div>
        </div>

        {/* Real Cost Banner */}
        {realCost && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            <div className="metric-card" style={{ borderLeft: '2px solid var(--accent-teal)' }}>
              <div className="metric-card__label">Today's AI Cost</div>
              <div className="metric-card__value" style={{ fontSize: '20px', color: 'var(--accent-teal)' }}>${todayCost.toFixed(6)}</div>
              <div className="metric-card__sub">{realTotalTokens.total} tokens</div>
            </div>
            <div className="metric-card" style={{ borderLeft: '2px solid var(--accent-cyan)' }}>
              <div className="metric-card__label">This Week</div>
              <div className="metric-card__value" style={{ fontSize: '20px', color: 'var(--accent-cyan)' }}>${weekCost.toFixed(6)}</div>
              <div className="metric-card__sub">{Math.round(weekCost / 0.00014)} token est.</div>
            </div>
            <div className="metric-card" style={{ borderLeft: '2px solid var(--accent-amber)' }}>
              <div className="metric-card__label">Total All-Time</div>
              <div className="metric-card__value" style={{ fontSize: '20px', color: 'var(--accent-amber)' }}>${alltimeCost.toFixed(6)}</div>
              <div className="metric-card__sub">{doneTasks.length} tasks completed</div>
            </div>
            <div className="metric-card" style={{ borderLeft: `2px solid ${costPerTask > 0.01 ? 'var(--accent-red)' : 'var(--accent-teal)'}` }}>
              <div className="metric-card__label">Cost per Task (Real)</div>
              <div className="metric-card__value" style={{ fontSize: '20px', color: costPerTask > 0.01 ? 'var(--accent-red)' : 'var(--accent-teal)' }}>${costPerTask.toFixed(6)}</div>
              <div className="metric-card__sub">V4 Flash @ $0.14/$0.28 per 1M tokens</div>
            </div>
          </div>
        )}

        <div className="hero-savings">
          <div className="hero-savings__left">
            <div className="hero-savings__label">Total Saved This Month (est.)</div>
            <div className="hero-savings__number">৳{monthlySavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div className="hero-savings__sub">vs equivalent human team ({agentCount} agents)</div>
          </div>
          <div className="hero-savings__right">
            <div className="hero-savings__stat">{agentCount}</div>
            <div className="hero-savings__stat-label">Active Agents</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>{doneTasks.length} tasks · ${alltimeCost.toFixed(6)} total cost</div>
          </div>
        </div>

        <div className="cost-breakdown">
          <div className="cost-card" style={{ animationDelay: '.1s' }}>
            <div className="cost-card__label">AI Agent Cost (est. monthly)</div>
            <div className="cost-card__items">
              {aiCosts.map((c, i) => (
                <div key={i} className="cost-row">
                  <span className="cost-row__name"><div className="cost-row__dot" style={{ background: c.dot }}></div>{c.name} ({c.count})</span>
                  <span className="cost-row__value cost-row__value--ai">{c.cost}</span>
                </div>
              ))}
              <div className="cost-total">
                <span className="cost-total__label">Total AI Cost</span>
                <span className="cost-total__value">${totalAIActual.toLocaleString()}/mo</span>
              </div>
            </div>
          </div>
          <div className="cost-card" style={{ animationDelay: '.15s' }}>
            <div className="cost-card__label">Equivalent Human Cost (est.)</div>
            <div className="cost-card__items">
              {humanCosts.map((c, i) => {
                const humanCount = Math.round((aiCosts[i]?.count || 1));
                return (
                  <div key={i} className="cost-row">
                    <span className="cost-row__name"><div className="cost-row__dot" style={{ background: c.dot }}></div>{c.name} ({humanCount})</span>
                    <span className="cost-row__value cost-row__value--human">৳{(c.base * humanCount).toLocaleString()}/mo</span>
                  </div>
                );
              })}
              <div className="cost-total">
                <span className="cost-total__label">Total Human Cost</span>
                <span className="cost-total__value" style={{ color: 'var(--accent-amber)' }}>৳{totalHumanActual.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</span>
              </div>
            </div>
          </div>
        </div>

        {recentCostTasks.length > 0 && (
          <div className="cost-card" style={{ gridColumn: '1/-1', padding: '20px' }}>
            <div className="cost-card__label" style={{ marginBottom: '12px' }}>Recent Task Costs (Real)</div>
            <div className="comp-table__header">
              <span>Task</span>
              <span>Agent</span>
              <span>Tokens</span>
              <span>Cost</span>
              <span>When</span>
            </div>
            {recentCostTasks.slice(0, 10).map((t, i) => (
              <div key={t.id} className="comp-table__row" style={{ animationDelay: `${i * 0.03}s` }}>
                <span className="comp-table__name" style={{ fontSize: '11px' }}>{t.task_title?.substring(0, 30) || 'No title'}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '11px', fontFamily: 'var(--mono)' }}>{t.agent}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '11px', fontFamily: 'var(--mono)' }}>
                  {(t.prompt_tokens || 0) + (t.completion_tokens || 0)}
                </span>
                <span style={{ color: 'var(--accent-amber)', fontSize: '11px', fontFamily: 'var(--mono)' }}>
                  ${parseFloat(t.cost_usd || 0).toFixed(6)}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
                  {t.completed_at ? new Date(t.completed_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="comp-table">
          <div className="comp-table__header">
            <span>Role / Tier</span>
            <span>AI Cost</span>
            <span>Human Salary</span>
            <span>Savings</span>
          </div>
          {comparison.map((c, i) => (
            <div key={i} className="comp-table__row" style={{ animationDelay: `${0.1 + i * 0.03}s` }}>
              <span className="comp-table__name">{c.role}</span>
              <span className="comp-table__ai">{c.ai}</span>
              <span className="comp-table__human">{c.human}</span>
              <span className="comp-table__savings">{c.savings}</span>
            </div>
          ))}
        </div>

        <div className="chart-section">
          <div className="chart-header">
            <div>
              <div className="chart-label">Tasks Completed (by day of week)</div>
            </div>
            <span className="chart-total">{doneTasks.length} total</span>
          </div>
          <div className="chart-wrap">
            {barData.map((b, i) => (
              <div key={i} className="bar" style={{ height: `${b.height}%`, animationDelay: `${0.1 + i * 0.05}s`, background: b.color }}>
                <span className="bar__value">{b.value}</span>
                <span className="bar__label">{b.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* REVENUE FORECAST PANEL */}
        <div className="cost-card" style={{ gridColumn: '1/-1', padding: '24px', animationDelay: '.25s' }}>
          <div className="section-header" style={{ marginBottom: '16px' }}>
            <div>
              <div className="section-label">Pipeline Projection</div>
              <h2 style={{ fontWeight: '500', fontSize: '18px', color: 'var(--text-primary)', margin: 0 }}>Revenue Forecast</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>
                Formula: Replied × 40% → Demos × 30% → Customers × $99 = MRR
              </span>
            </div>
          </div>
          {pipeline ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-surface)' }}>
                <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--text-muted)', marginBottom: '6px' }}>👥 Prospects in Pipeline</div>
                <div style={{ fontFamily: 'var(--mono)', fontWeight: '600', fontSize: '28px', color: 'var(--accent-cyan)', letterSpacing: '-.03em' }}>{totalProspects}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>{repliedProspects} in active stages</div>
              </div>
              <div style={{ padding: '16px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-surface)' }}>
                <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--text-muted)', marginBottom: '6px' }}>📅 Expected Demos (40%)</div>
                <div style={{ fontFamily: 'var(--mono)', fontWeight: '600', fontSize: '28px', color: 'var(--accent-purple)', letterSpacing: '-.03em' }}>{expectedDemos}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>of {repliedProspects} replied prospects</div>
              </div>
              <div style={{ padding: '16px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-surface)' }}>
                <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--text-muted)', marginBottom: '6px' }}>⭐ Estimated Customers (30%)</div>
                <div style={{ fontFamily: 'var(--mono)', fontWeight: '600', fontSize: '28px', color: 'var(--accent-amber)', letterSpacing: '-.03em' }}>{expectedCustomers}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>of {expectedDemos} demo attendees</div>
              </div>
              <div style={{ padding: '16px', borderRadius: '8px', border: '0.5px solid rgba(15,158,117,.3)', background: 'rgba(15,158,117,.04)' }}>
                <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--accent-teal)', marginBottom: '6px' }}>💰 Projected MRR ($99/customer)</div>
                <div style={{ fontFamily: 'var(--mono)', fontWeight: '600', fontSize: '32px', color: 'var(--accent-teal)', letterSpacing: '-.03em' }}>${projectedMRR.toLocaleString()}</div>
                <div style={{ fontSize: '11px', color: 'var(--accent-teal)', marginTop: '4px', fontFamily: 'var(--mono)' }}>ARR: ${projectedARR.toLocaleString()}/yr</div>
              </div>
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '20px', background: 'var(--bg-surface)', borderRadius: '8px', border: 'var(--border-thin)' }}>
              <div style={{ fontSize: '24px' }}>📊</div>
              <div className="empty-state__title">No revenue data yet</div>
              <div className="empty-state__sub">Add prospects to the pipeline to see revenue forecasts</div>
              <button className="empty-state__action" onClick={() => window.location.reload()}>↻ Refresh</button>
            </div>
          )}
        </div>
      </main>

      <aside className="right-panel" style={{ gridArea: 'right', overflowY: 'auto', borderLeft: 'var(--border-thin)', background: 'var(--bg-surface)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <div className="panel-label">Real Cost Metrics</div>
          <div style={{ padding: '14px 16px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)' }}>
            <div className="panel-label" style={{ marginBottom: '4px' }}>Cost per Task (Real)</div>
            <div style={{ fontFamily: 'var(--mono)', fontWeight: '500', fontSize: '28px', color: 'var(--text-primary)', letterSpacing: '-.02em' }}>${costPerTask.toFixed(6)}</div>
            <div style={{ fontSize: '11px', color: 'var(--accent-teal)', marginTop: '2px', fontFamily: 'var(--mono)' }}>{doneTasks.length} tasks · ${alltimeCost.toFixed(6)} total</div>
          </div>
        </div>

        <div>
          <div className="panel-label">Cost Metrics</div>
          <div className="metrics-mini">
            {[
              { label: 'Agents Deployed', value: String(agentCount) },
              { label: 'Today Cost', value: `$${todayCost.toFixed(6)}`, color: todayCost > 0 ? 'var(--accent-amber)' : 'var(--text-muted)' },
              { label: 'Week Cost', value: `$${weekCost.toFixed(6)}` },
              { label: 'Total Cost', value: `$${alltimeCost.toFixed(6)}`, color: 'var(--accent-gold)' },
              { label: 'Total Tokens', value: realTotalTokens.total.toLocaleString() },
              { label: 'Prompt Tokens', value: realTotalTokens.prompt.toLocaleString() },
              { label: 'Completion Tokens', value: realTotalTokens.completion.toLocaleString() },
            ].map((m, i) => (
              <div key={i} className="metric-mini">
                <span className="metric-mini__label">{m.label}</span>
                <span className="metric-mini__value" style={m.color ? { color: m.color } : {}}>{m.value}</span>
              </div>
            ))}
          </div>
        </div>

        {mostExpensiveAgent && (
          <div>
            <div className="panel-label">Most Expensive Agent</div>
            <div style={{ padding: '14px 16px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)' }}>
              <div style={{ fontFamily: 'var(--mono)', fontWeight: '500', fontSize: '16px', color: 'var(--accent-amber)' }}>{mostExpensiveAgent.agent}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                ${parseFloat(mostExpensiveAgent.total_cost).toFixed(6)} · {mostExpensiveAgent.tasks} tasks · {(mostExpensiveAgent.prompt_tokens || 0) + (mostExpensiveAgent.completion_tokens || 0)} tokens
              </div>
            </div>
          </div>
        )}

        {/* Revenue Forecast Mini */}
        <div>
          <div className="panel-label">Revenue Projection</div>
          <div style={{ padding: '14px 16px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)' }}>
            {pipeline ? (
              <>
                <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--text-muted)', marginBottom: '4px' }}>Projected MRR</div>
                <div style={{ fontFamily: 'var(--mono)', fontWeight: '600', fontSize: '28px', color: 'var(--accent-teal)', letterSpacing: '-.03em' }}>${projectedMRR.toLocaleString()}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{totalProspects} prospects · {expectedCustomers} est. customers</div>
                <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '0.5px solid var(--border-default)' }}>
                  {[
                    { label: 'Pipeline Size', value: totalProspects },
                    { label: 'Est. Customers', value: expectedCustomers },
                    { label: 'Projected ARR', value: `$${projectedARR.toLocaleString()}` },
                  ].map((m, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', padding: '3px 0' }}>
                      <span style={{ color: 'var(--text-muted)' }}>{m.label}</span>
                      <span style={{ color: 'var(--text-primary)', fontFamily: 'var(--mono)', fontSize: '11px' }}>{m.value}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>No pipeline data available</div>
            )}
          </div>
        </div>

        <div>
          <div className="panel-label">Projections</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {[
              { agents: '50 agents', saved: '$125k saved/mo' },
              { agents: '100 agents', saved: '$250k saved/mo' },
              { agents: '500 agents', saved: '$1.25M saved/mo' },
            ].map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', padding: '6px 0' }}>
                <span style={{ color: 'var(--text-muted)' }}>{p.agents}</span>
                <span style={{ color: 'var(--text-primary)', fontFamily: 'var(--mono)' }}>{p.saved}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

// Define humanCosts outside component so it's available
const humanCosts = [
  { name: 'Senior Manager', base: 95000, dot: 'var(--accent-cyan)' },
  { name: 'Sales Executive', base: 50000, dot: 'var(--accent-teal)' },
  { name: 'Analysts', base: 10000, dot: 'var(--accent-purple)' },
  { name: 'Software Engineer', base: 60000, dot: 'var(--accent-blue)' },
  { name: 'Support', base: 5000, dot: 'var(--accent-amber)' },
];
