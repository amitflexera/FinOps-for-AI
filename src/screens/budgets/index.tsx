import React from 'react'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { KpiCard, Card, SectionHeader, Badge, PageHeader, Button, Tabs, GaugeBar, DomainBadge, fmt$, fmtNum } from '../../components/ui'
import { BUDGETS, RECOMMENDATIONS } from '../../data/budgets'

export function BudgetList() {
  const nav = useNavigate()
  return (
    <div className="fade-in">
      <PageHeader title="AI Budgets" description="Cross-domain budget tracking for all AI spend categories" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard
          title="Total Budget"
          value={fmt$(BUDGETS.reduce((s, b) => s + b.limit, 0))}
          subtitle={`${BUDGETS.length} active budgets`}
        />
        <KpiCard
          title="Total Spent"
          value={fmt$(BUDGETS.reduce((s, b) => s + b.used, 0))}
          delta={Math.round((BUDGETS.reduce((s, b) => s + b.used, 0) / BUDGETS.reduce((s, b) => s + b.limit, 0)) * 100 - 100)}
          deltaLabel="vs. budget"
        />
        <KpiCard
          title="Over Budget"
          value={String(BUDGETS.filter(b => b.used > b.limit).length)}
          accent={BUDGETS.some(b => b.used > b.limit) ? 'var(--red40)' : undefined}
        />
        <KpiCard
          title="Forecast Overruns"
          value={String(BUDGETS.filter(b => b.forecastEnd > b.limit).length)}
          accent={BUDGETS.some(b => b.forecastEnd > b.limit) ? 'var(--gold50)' : undefined}
        />
      </div>

      <Card style={{ padding: '20px' }}>
        <SectionHeader title="All Budgets" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Budget', 'Domain', 'Period', 'Limit', 'Used MTD', 'Forecast', 'Status', 'Progress', ''].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['Limit', 'Used MTD', 'Forecast'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BUDGETS.map(b => {
              const pct = Math.round((b.used / b.limit) * 100)
              const overBudget = b.status === 'breach'
              const forecastOver = b.forecastEnd > b.limit
              return (
                <tr key={b.id} style={{ borderBottom: '1px solid var(--color-border)', cursor: 'pointer' }}
                  onClick={() => nav(`/budgets/ai/${b.id}`)}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--gray05)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '')}>
                  <td style={{ padding: '10px 12px', fontWeight: 500 }}>{b.name}</td>
                  <td style={{ padding: '10px 12px' }}><DomainBadge domain={b.domain} /></td>
                  <td style={{ padding: '10px 12px', color: 'var(--gray60)', fontSize: '12px' }}>{b.period}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace', fontWeight: 600 }}>{fmt$(b.limit)}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace', fontWeight: 600, color: overBudget ? 'var(--red70)' : undefined }}>{fmt$(b.used)}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace', color: forecastOver ? 'var(--gold70)' : 'var(--gray60)' }}>{fmt$(b.forecastEnd)}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <Badge label={b.status === 'breach' ? 'Over Budget' : b.status === 'warning' ? 'At Risk' : 'On Track'} variant={b.status === 'breach' ? 'danger' : b.status === 'warning' ? 'warning' : 'success'} />
                  </td>
                  <td style={{ padding: '10px 12px', minWidth: '100px' }}>
                    <div style={{ height: '6px', background: 'var(--gray15)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(pct, 100)}%`, height: '100%', background: overBudget ? 'var(--red40)' : b.status === 'warning' ? 'var(--gold50)' : 'var(--green50)', borderRadius: 'var(--radius-full)' }} />
                    </div>
                    <div style={{ fontSize: '10px', color: 'var(--gray60)', marginTop: '2px' }}>{pct}%</div>
                  </td>
                  <td style={{ padding: '10px 12px', color: 'var(--blue55)', fontSize: '12px' }}>Detail →</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function BudgetDetail({ budgetId }: { budgetId: string }) {
  const budget = BUDGETS.find(b => b.id === budgetId) ?? BUDGETS[0]
  const pct = Math.round((budget.used / budget.limit) * 100)
  const overBudget = budget.status === 'breach'
  const forecastOver = budget.forecastEnd > budget.limit

  // Generate spend trend data
  const dailyAvg = budget.used / 20
  const days = Array.from({ length: 30 }, (_, i) => {
    const daySpend = i < 20 ? dailyAvg * (1 + (Math.random() - 0.5) * 0.4) : 0
    return { day: `Day ${i + 1}`, cumulative: 0, daily: Math.round(daySpend) }
  })
  days.forEach((d, i) => { d.cumulative = i === 0 ? d.daily : days[i - 1].cumulative + d.daily })

  return (
    <div className="fade-in">
      <PageHeader title={budget.name} description={`${budget.domain} · ${budget.period} · Teams: ${budget.teams.join(', ')}`} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Budget Limit" value={fmt$(budget.limit)} />
        <KpiCard title="Used MTD" value={fmt$(budget.used)} accent={overBudget ? 'var(--red40)' : undefined} />
        <KpiCard title="Forecast" value={fmt$(budget.forecastEnd)} accent={forecastOver ? 'var(--gold50)' : undefined} />
        <KpiCard title="Utilisation" value={`${pct}%`} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Cumulative Spend vs. Budget" />
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={days}>
              <defs>
                <linearGradient id="g-budget" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--blue50)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--blue50)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={4} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: number) => fmt$(v)} />
              <ReferenceLine y={budget.limit} stroke="var(--red40)" strokeDasharray="5 5" label={{ value: 'Budget', position: 'right', style: { fontSize: 11, fill: 'var(--red70)' } }} />
              <Area type="monotone" dataKey="cumulative" name="Cumulative Spend" stroke="var(--blue50)" fill="url(#g-budget)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Budget Health" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingTop: '8px' }}>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--gray60)', marginBottom: '6px' }}>Budget Consumption</div>
              <GaugeBar value={budget.used} max={budget.limit} label={`${fmt$(budget.used)} / ${fmt$(budget.limit)}`} thresholds={{ warn: 80, danger: 100 }} />
            </div>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--gray60)', marginBottom: '6px' }}>Forecast vs. Budget</div>
              <GaugeBar value={budget.forecastEnd} max={budget.limit * 1.3} label={`Forecast: ${fmt$(budget.forecastEnd)}`} thresholds={{ warn: 80, danger: 100 }} />
            </div>
            <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: overBudget ? 'var(--red05)' : forecastOver ? 'var(--gold30)' : 'var(--green10)', fontSize: '13px' }}>
              <strong>{overBudget ? '🔴 Over Budget' : forecastOver ? '🟡 At Risk' : '🟢 On Track'}</strong>
              <div style={{ marginTop: '4px', color: 'var(--gray60)' }}>
                {overBudget ? `Exceeded by ${fmt$(budget.used - budget.limit)} (${Math.round((budget.used / budget.limit - 1) * 100)}% over)` :
                  forecastOver ? `Forecast exceeds budget by ${fmt$(budget.forecastEnd - budget.limit)}` :
                    `${fmt$(budget.limit - budget.used)} remaining this period`}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
