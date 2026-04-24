import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts'
import {
  BarChart3, Zap, Cpu, DollarSign, AlertTriangle
} from 'lucide-react'
import { Breadcrumb } from '../App'
import { KpiCard, Card, SectionHeader, AlertStrip, PageHeader, ProviderChip, DeltaCell } from '../components/ui'
import {
  OVERVIEW_SUMMARY, TREND_DATA, TOP_COST_DRIVERS, ANOMALIES, fmtUSD
} from '../data/mock'

const PROVIDER_COLORS: Record<string, string> = {
  aws: '#FF9900', azure: '#0078D4', gcp: '#34A853',
  openai: '#10A37F', anthropic: '#D97706'
}

const DONUT_DATA = [
  { name: 'Azure OpenAI', value: 45_230, color: '#0078D4' },
  { name: 'AWS GPU',      value: 38_100, color: '#FF9900' },
  { name: 'OpenAI API',   value: 22_450, color: '#10A37F' },
  { name: 'GCP Vertex',   value: 18_800, color: '#34A853' },
  { name: 'SageMaker',    value: 17_600, color: '#FF6B35' },
  { name: 'Anthropic',    value: 12_900, color: '#D97706' },
  { name: 'Other',        value: 129_650,color: '#C1C7CD' },
]

const CUSTOM_TOOLTIP_TREND = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--navy80)', border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 'var(--radius-md)', padding: '10px 14px', boxShadow: 'var(--shadow-md)'
    }}>
      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
          <span style={{ color: '#fff', fontSize: '12px' }}>{p.name}: </span>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: '12px' }}>${p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

export function OverviewScreen() {
  const navigate = useNavigate()
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d')
  const s = OVERVIEW_SUMMARY
  const budgetPct = Math.round((s.budgetStatus.used / s.budgetStatus.limit) * 100)

  return (
    <div className="fade-in">
      <Breadcrumb crumbs={[{ label: 'AI Spend Management' }, { label: 'Overview' }]} />

      <PageHeader
        title="AI Spend Management"
        description="All AI/ML spend across cloud providers, APIs, and managed services"
        actions={
          <div style={{ display: 'flex', gap: '6px', background: 'var(--gray10)', borderRadius: 'var(--radius-md)', padding: '3px' }}>
            {(['7d', '30d', '90d'] as const).map(p => (
              <button key={p} onClick={() => setPeriod(p)} style={{
                padding: '4px 10px', borderRadius: 'var(--radius-sm)', fontSize: '12px', fontWeight: 500,
                background: period === p ? '#fff' : 'transparent', cursor: 'pointer',
                color: period === p ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                boxShadow: period === p ? 'var(--shadow-sm)' : 'none', border: 'none'
              }}>{p}</button>
            ))}
          </div>
        }
      />

      {/* Anomaly strip */}
      {ANOMALIES.filter(a => a.severity !== 'info').length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '24px' }}>
          {ANOMALIES.filter(a => a.severity !== 'info').map(a => (
            <AlertStrip
              key={a.id}
              severity={a.severity}
              message={a.message}
              actionLabel={a.type === 'budget-breach' ? 'View Budget →' : a.type === 'idle-resource' ? 'View GPU →' : 'Investigate →'}
              onAction={() => navigate(a.link)}
            />
          ))}
        </div>
      )}

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <KpiCard
          title="Total AI Spend MTD"
          value={fmtUSD(s.totalMTD)}
          delta={s.deltaPercent}
          deltaLabel="vs prior month"
          icon={<DollarSign size={16} color="var(--blue60)" />}
          iconBg="var(--blue10)"
        />
        <KpiCard
          title="LLM API Costs"
          value={fmtUSD(s.apiCosts)}
          delta={22.4}
          deltaLabel="vs prior month"
          icon={<Zap size={16} color="var(--color-openai)" />}
          iconBg="var(--color-openai-bg)"
          action={{ label: 'View breakdown →', onClick: () => navigate('/ai-costs/api') }}
        />
        <KpiCard
          title="GPU / Infrastructure"
          value={fmtUSD(s.infraCosts)}
          delta={18.1}
          deltaLabel="vs prior month"
          icon={<Cpu size={16} color="var(--color-aws)" />}
          iconBg="var(--color-aws-bg)"
          action={{ label: 'View GPU utilisation →', onClick: () => navigate('/ai-costs/infra') }}
        />
        <KpiCard
          title="Budget Status"
          value={`${budgetPct}%`}
          delta={budgetPct - 76}
          deltaLabel={`$${fmtUSD(s.budgetStatus.limit - s.budgetStatus.used)} remaining`}
          accent={budgetPct >= 95 ? 'var(--red40)' : budgetPct >= 80 ? 'var(--gold50)' : undefined}
          icon={<AlertTriangle size={16} color={budgetPct >= 80 ? 'var(--gold70)' : 'var(--green70)'} />}
          iconBg={budgetPct >= 80 ? 'var(--gold30)' : 'var(--green10)'}
          action={{ label: 'Manage budgets →', onClick: () => navigate('/budgets/ai') }}
        />
      </div>

      {/* Row 2: Trend chart + Donut */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '16px', marginBottom: '24px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Spend Trend" subtitle="Daily AI cost by category (USD)" />
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={TREND_DATA} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--gray50)' }} tickLine={false} axisLine={false} interval={2} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--gray50)' }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CUSTOM_TOOLTIP_TREND />} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', paddingTop: '12px' }} />
              <Line type="monotone" dataKey="api" name="LLM API" stroke="#10A37F" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="infra" name="GPU / Infra" stroke="#FF9900" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="managed" name="Managed AI" stroke="#0078D4" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Provider Mix" subtitle="MTD spend distribution" />
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={DONUT_DATA} cx="50%" cy="50%" innerRadius={52} outerRadius={78} paddingAngle={2} dataKey="value">
                {DONUT_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => fmtUSD(v)} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '4px' }}>
            {DONUT_DATA.slice(0, 5).map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', flex: 1 }}>{d.name}</span>
                <span style={{ fontSize: '11px', fontWeight: 600 }}>{fmtUSD(d.value)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 3: Top cost drivers + Anomaly info */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '16px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader
            title="Top Cost Drivers"
            subtitle="Highest spend sources this month"
            action={
              <button onClick={() => navigate('/ai-costs/api')} style={{
                fontSize: 'var(--font-size-xs)', color: 'var(--blue55)', background: 'none',
                border: 'none', cursor: 'pointer', fontWeight: 500
              }}>View all →</button>
            }
          />
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  {['Source', 'Provider', 'MTD Cost', 'vs Prior', ''].map(h => (
                    <th key={h} style={{ padding: '7px 10px', textAlign: 'left', fontWeight: 600, fontSize: '10.5px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--gray05)', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TOP_COST_DRIVERS.map((d, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLTableRowElement).style.background = 'var(--gray05)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLTableRowElement).style.background = '')}
                  >
                    <td style={{ padding: '9px 10px', fontWeight: 500 }}>{d.source}</td>
                    <td style={{ padding: '9px 10px' }}><ProviderChip provider={d.provider} /></td>
                    <td style={{ padding: '9px 10px', fontWeight: 700 }}>{fmtUSD(d.mtdCost)}</td>
                    <td style={{ padding: '9px 10px' }}><DeltaCell value={d.deltaPercent} /></td>
                    <td style={{ padding: '9px 10px' }}>
                      <button onClick={() => navigate('/ai-costs/api')} style={{ fontSize: '11px', color: 'var(--blue55)', background: 'none', border: 'none', cursor: 'pointer' }}>Details →</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Daily mini bar */}
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Daily Spend (last 13 days)" subtitle="USD" />
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={TREND_DATA} barSize={14} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'var(--gray50)' }} tickLine={false} axisLine={false} interval={3} />
              <YAxis hide />
              <Tooltip formatter={(v: number) => fmtUSD(v)} />
              <Bar dataKey="api"   name="API"   stackId="a" fill="#10A37F" radius={[0,0,0,0]} />
              <Bar dataKey="infra" name="Infra" stackId="a" fill="#FF9900" radius={[0,0,0,0]} />
              <Bar dataKey="managed" name="Managed" stackId="a" fill="#0078D4" radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>

          {/* All anomaly info */}
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Active Alerts</span>
            {ANOMALIES.map(a => (
              <div key={a.id} onClick={() => navigate(a.link)} style={{ cursor: 'pointer', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '11px', marginTop: 2 }}>
                  {a.severity === 'critical' ? '🔴' : a.severity === 'warning' ? '🟡' : '🔵'}
                </span>
                <span style={{ fontSize: '11.5px', color: 'var(--color-text-primary)', lineHeight: '1.4' }}>{a.message}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
