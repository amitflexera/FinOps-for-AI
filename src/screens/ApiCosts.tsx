import React, { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts'
import { Breadcrumb } from '../App'
import { Card, SectionHeader, Tabs, Badge, ProviderChip, ApprovalBadge, DeltaCell, PageHeader, AlertStrip } from '../components/ui'
import { API_PROVIDERS, fmtUSD, fmtTokens } from '../data/mock'

const ALL_TAB = { id: 'all', label: 'All Providers', badge: `$${Math.round(API_PROVIDERS.reduce((s, p) => s + p.mtdCost, 0) / 1000)}K` }

export function ApiCostsScreen() {
  const [activeProvider, setActiveProvider] = useState('all')
  const providers = activeProvider === 'all' ? API_PROVIDERS : API_PROVIDERS.filter(p => p.id === activeProvider)

  const tabs = [
    ALL_TAB,
    ...API_PROVIDERS.map(p => ({
      id: p.id,
      label: p.name,
      badge: `$${Math.round(p.mtdCost / 1000)}K`
    }))
  ]

  const totalCost = API_PROVIDERS.reduce((s, p) => s + p.mtdCost, 0)
  const totalPrior = API_PROVIDERS.reduce((s, p) => s + p.priorCost, 0)
  const totalDelta = ((totalCost - totalPrior) / totalPrior) * 100

  // Provider bar chart data
  const barData = API_PROVIDERS.map(p => ({ name: p.name, cost: p.mtdCost, color: p.provider === 'azure' ? '#0078D4' : p.provider === 'openai' ? '#10A37F' : p.provider === 'anthropic' ? '#D97706' : p.provider === 'aws' ? '#FF9900' : '#4285F4' }))

  return (
    <div className="fade-in">
      <Breadcrumb crumbs={[{ label: 'AI Spend Management', path: '/ai-costs' }, { label: 'LLM API Costs' }]} />

      <PageHeader
        title="LLM API Costs"
        description={`Total: ${fmtUSD(totalCost)} MTD · `}
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DeltaCell value={totalDelta} />
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>vs prior month</span>
          </div>
        }
      />

      {/* Unapproved model alert */}
      <div style={{ marginBottom: 20 }}>
        <AlertStrip severity="warning" message="Gemini 1.5 Pro detected in Vertex AI — this model is not on the approved list. 2 teams actively calling it." actionLabel="Review model →" />
      </div>

      {/* Provider tabs */}
      <div style={{ marginBottom: '20px', overflowX: 'auto' }}>
        <Tabs tabs={tabs} active={activeProvider} onChange={setActiveProvider} />
      </div>

      {/* Summary cards + bar chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '16px', marginBottom: '20px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Provider Summary" subtitle="MTD cost and token volume" />
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  {['Provider', 'MTD Cost', 'vs Prior', 'Models', 'Status'].map(h => (
                    <th key={h} style={{ padding: '7px 10px', textAlign: 'left', fontWeight: 600, fontSize: '10.5px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', background: 'var(--gray05)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(activeProvider === 'all' ? API_PROVIDERS : API_PROVIDERS.filter(p => p.id === activeProvider)).map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--color-border)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLTableRowElement).style.background = 'var(--gray05)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLTableRowElement).style.background = '')}
                  >
                    <td style={{ padding: '10px 10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                        <ProviderChip provider={p.provider} />
                        <span style={{ fontWeight: 500 }}>{p.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 10px', fontWeight: 700 }}>{fmtUSD(p.mtdCost)}</td>
                    <td style={{ padding: '10px 10px' }}><DeltaCell value={p.delta} /></td>
                    <td style={{ padding: '10px 10px', color: 'var(--color-text-secondary)' }}>{p.models.length}</td>
                    <td style={{ padding: '10px 10px' }}>
                      {p.models.some(m => m.status === 'unapproved') ? <Badge label="Unapproved model" variant="danger" size="xs" /> :
                       p.models.some(m => m.status === 'review') ? <Badge label="Review needed" variant="warning" size="xs" /> :
                       <Badge label="All approved" variant="success" size="xs" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Cost by Provider" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} layout="vertical" margin={{ left: 0, right: 8, top: 0, bottom: 0 }} barSize={14}>
              <XAxis type="number" tick={{ fontSize: 10, fill: 'var(--gray50)' }} tickFormatter={v => `$${v / 1000}K`} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: 'var(--gray70)' }} width={100} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: number) => fmtUSD(v)} />
              <Bar dataKey="cost" radius={[0, 4, 4, 0]}>
                {barData.map((b, i) => <Cell key={i} fill={b.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Model breakdown tables */}
      {providers.map(p => (
        <Card key={p.id} style={{ padding: '20px', marginBottom: '16px' }}>
          <SectionHeader
            title={`${p.name} — Model Breakdown`}
            subtitle={`${fmtUSD(p.mtdCost)} MTD · ${Object.keys(p.teamAttribution).join(', ')}`}
          />
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  {['Model', 'MTD Cost', 'Input Tokens', 'Output Tokens', 'Requests', 'Approval'].map(h => (
                    <th key={h} style={{ padding: '7px 10px', textAlign: 'left', fontWeight: 600, fontSize: '10.5px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', background: 'var(--gray05)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.models.map((m, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--color-border)', background: m.status === 'unapproved' ? '#FFF8F9' : undefined }}>
                    <td style={{ padding: '10px 10px', fontWeight: 600, fontFamily: 'var(--font-family)', fontSize: '12.5px' }}>
                      {m.status === 'unapproved' && <span style={{ marginRight: 4 }}>🔴</span>}
                      {m.model}
                    </td>
                    <td style={{ padding: '10px 10px', fontWeight: 700 }}>{fmtUSD(m.mtdCost)}</td>
                    <td style={{ padding: '10px 10px', color: 'var(--color-text-secondary)' }}>{fmtTokens(m.inputTokens)}</td>
                    <td style={{ padding: '10px 10px', color: 'var(--color-text-secondary)' }}>{m.outputTokens ? fmtTokens(m.outputTokens) : '—'}</td>
                    <td style={{ padding: '10px 10px', color: 'var(--color-text-secondary)' }}>{fmtTokens(m.requests)}</td>
                    <td style={{ padding: '10px 10px' }}><ApprovalBadge status={m.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Team attribution */}
          <div style={{ marginTop: '16px', padding: '12px 0 0', borderTop: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Team Attribution</span>
            <div style={{ display: 'flex', gap: '16px', marginTop: '10px', flexWrap: 'wrap' }}>
              {Object.entries(p.teamAttribution).map(([team, pct]) => (
                <div key={team}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, gap: 8 }}>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-primary)' }}>{team}</span>
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>{Math.round(pct * 100)}%</span>
                  </div>
                  <div style={{ width: 140, height: 5, background: 'var(--gray15)', borderRadius: 'var(--radius-full)' }}>
                    <div style={{ width: `${pct * 100}%`, height: '100%', background: 'var(--blue45)', borderRadius: 'var(--radius-full)' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
