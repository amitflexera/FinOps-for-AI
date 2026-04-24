import React, { useState } from 'react'
import { Breadcrumb } from '../App'
import { Card, SectionHeader, Badge, PageHeader, Button, BudgetBar, AlertStrip } from '../components/ui'
import { BUDGETS, fmtUSD } from '../data/mock'
import { Plus, X } from 'lucide-react'

export function BudgetsScreen() {
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({
    name: '', provider: 'all', service: 'all', team: 'all',
    period: 'Monthly', limit: '', warnAt: '80', alertAt: '100',
  })

  const breaching = BUDGETS.filter(b => b.status === 'breach').length
  const warning   = BUDGETS.filter(b => b.status === 'warning').length

  return (
    <div className="fade-in">
      <Breadcrumb crumbs={[{ label: 'AI Spend Management', path: '/ai-costs' }, { label: 'Budgets' }]} />

      <PageHeader
        title="AI Budgets"
        description="Set spend limits across providers, services, and teams"
        actions={
          <Button variant="primary" icon={<Plus size={14} />} onClick={() => setShowCreate(true)}>
            New Budget
          </Button>
        }
      />

      {breaching > 0 && <div style={{ marginBottom: 16 }}><AlertStrip severity="critical" message={`${breaching} budget${breaching > 1 ? 's' : ''} are over limit — immediate action required`} /></div>}
      {warning   > 0 && <div style={{ marginBottom: 16 }}><AlertStrip severity="warning"  message={`${warning} budget${warning > 1 ? 's' : ''} are approaching limit (>80% used)`} /></div>}

      {/* Budget list */}
      <Card style={{ padding: 0 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Budget Name', 'Period', 'Teams', 'Progress', 'Limit', 'Status', 'Last Alert', ''].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600, fontSize: '10.5px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', background: 'var(--gray05)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BUDGETS.map(b => (
              <tr key={b.id}
                style={{ borderBottom: '1px solid var(--color-border)', background: b.status === 'breach' ? '#FFF8F8' : undefined }}
                onMouseEnter={e => ((e.currentTarget as HTMLTableRowElement).style.background = b.status === 'breach' ? '#FFF0F0' : 'var(--gray05)')}
                onMouseLeave={e => ((e.currentTarget as HTMLTableRowElement).style.background = b.status === 'breach' ? '#FFF8F8' : '')}
              >
                <td style={{ padding: '12px 14px', fontWeight: 600 }}>
                  {b.status === 'breach' && <span style={{ marginRight: 5 }}>🔴</span>}
                  {b.status === 'warning' && <span style={{ marginRight: 5 }}>⚠️</span>}
                  {b.name}
                </td>
                <td style={{ padding: '12px 14px', color: 'var(--color-text-secondary)' }}>{b.period}</td>
                <td style={{ padding: '12px 14px', color: 'var(--color-text-secondary)', fontSize: '12px' }}>{b.teams.join(', ')}</td>
                <td style={{ padding: '12px 14px', minWidth: 180 }}><BudgetBar used={b.used} limit={b.limit} /></td>
                <td style={{ padding: '12px 14px', fontWeight: 600 }}>{fmtUSD(b.limit)}</td>
                <td style={{ padding: '12px 14px' }}>
                  <Badge
                    label={b.status === 'breach' ? '● Over limit' : b.status === 'warning' ? '⚠ Warning' : '✓ On track'}
                    variant={b.status === 'breach' ? 'danger' : b.status === 'warning' ? 'warning' : 'success'}
                  />
                </td>
                <td style={{ padding: '12px 14px', color: 'var(--color-text-secondary)', fontSize: '12px' }}>{b.lastAlert ?? '—'}</td>
                <td style={{ padding: '12px 14px' }}>
                  <Button size="sm" variant="ghost">Edit</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Create budget modal */}
      {showCreate && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={e => { if (e.target === e.currentTarget) setShowCreate(false) }}>
          <div style={{
            background: 'var(--color-surface)', borderRadius: 'var(--radius-xl)',
            padding: 28, width: 520, maxWidth: '95vw', boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--color-border)', maxHeight: '90vh', overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700 }}>Create AI Budget</h2>
              <button onClick={() => setShowCreate(false)} style={{ background: 'none', padding: 4, borderRadius: 'var(--radius-md)', color: 'var(--gray50)', cursor: 'pointer' }}><X size={18} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <FormField label="Budget Name" required>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. ML Engineering – Azure OpenAI" style={inputStyle} />
              </FormField>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <FormField label="Provider">
                  <select value={form.provider} onChange={e => setForm(f => ({ ...f, provider: e.target.value }))} style={inputStyle}>
                    <option value="all">All Providers</option>
                    <option value="azure">Azure OpenAI</option>
                    <option value="openai">OpenAI</option>
                    <option value="anthropic">Anthropic</option>
                    <option value="aws">AWS (Bedrock / EC2)</option>
                    <option value="gcp">GCP (Vertex AI)</option>
                  </select>
                </FormField>
                <FormField label="Service / Resource">
                  <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))} style={inputStyle}>
                    <option value="all">All AI Services</option>
                    <option value="llm-api">LLM API only</option>
                    <option value="gpu">GPU Instances only</option>
                    <option value="managed">Managed AI only</option>
                  </select>
                </FormField>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <FormField label="Team">
                  <select value={form.team} onChange={e => setForm(f => ({ ...f, team: e.target.value }))} style={inputStyle}>
                    <option value="all">All Teams</option>
                    <option value="ml-engineering">ML Engineering</option>
                    <option value="data-science">Data Science</option>
                    <option value="platform">Platform Team</option>
                    <option value="security-ai">Security AI</option>
                  </select>
                </FormField>
                <FormField label="Period">
                  <select value={form.period} onChange={e => setForm(f => ({ ...f, period: e.target.value }))} style={inputStyle}>
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                  </select>
                </FormField>
              </div>

              <FormField label="Budget Limit (USD)" required>
                <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                  <span style={{ padding: '7px 10px', background: 'var(--gray10)', border: '1px solid var(--color-border)', borderRight: 'none', borderRadius: 'var(--radius-md) 0 0 var(--radius-md)', fontSize: 'var(--font-size-sm)', color: 'var(--gray50)' }}>$</span>
                  <input type="number" value={form.limit} onChange={e => setForm(f => ({ ...f, limit: e.target.value }))} placeholder="10000" style={{ ...inputStyle, borderRadius: '0 var(--radius-md) var(--radius-md) 0', borderLeft: 'none', flex: 1 }} />
                </div>
              </FormField>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <FormField label="Warn at (% of budget)">
                  <input type="number" value={form.warnAt} min={1} max={100} onChange={e => setForm(f => ({ ...f, warnAt: e.target.value }))} style={inputStyle} />
                </FormField>
                <FormField label="Hard limit at (%)">
                  <input type="number" value={form.alertAt} min={1} max={200} onChange={e => setForm(f => ({ ...f, alertAt: e.target.value }))} style={inputStyle} />
                </FormField>
              </div>

              <div style={{ paddingTop: 4, borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <Button variant="secondary" onClick={() => setShowCreate(false)}>Cancel</Button>
                <Button variant="primary" onClick={() => setShowCreate(false)}>Create Budget</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '7px 10px',
  borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)',
  fontSize: 'var(--font-size-sm)', background: 'var(--color-surface)',
  color: 'var(--color-text-primary)', outline: 'none',
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
        {label}{required && <span style={{ color: 'var(--red70)', marginLeft: 2 }}>*</span>}
      </label>
      {children}
    </div>
  )
}
