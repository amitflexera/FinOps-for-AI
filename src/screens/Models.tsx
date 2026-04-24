import React, { useState } from 'react'
import {
  ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ZAxis
} from 'recharts'
import { Breadcrumb } from '../App'
import { Card, SectionHeader, Tabs, ApprovalBadge, PageHeader, Button, Badge, ProviderChip } from '../components/ui'
import { ALL_MODELS, MODEL_SPECS, fmtUSD, fmtTokens } from '../data/mock'
import { Calculator, BarChart3 } from 'lucide-react'

const PROVIDER_COLORS: Record<string, string> = {
  openai: '#10A37F', azure: '#0078D4', anthropic: '#D97706',
  aws: '#FF9900', gcp: '#4285F4'
}

export function ModelsScreen() {
  const [tab, setTab] = useState('explorer')
  const [compareA, setCompareA] = useState('GPT-4o')
  const [compareB, setCompareB] = useState('Claude 3.5 Sonnet')
  const [inputM, setInputM] = useState(100)
  const [outputM, setOutputM] = useState(20)

  const scatterData = ALL_MODELS.filter(m => MODEL_SPECS[m.model]).map(m => ({
    name: m.model,
    cost: MODEL_SPECS[m.model]?.inputPer1M ?? 0,
    quality: MODEL_SPECS[m.model]?.quality ?? 0,
    volume: m.requests / 1_000_000,
    provider: m.provider,
    status: m.status,
  }))

  const specA = MODEL_SPECS[compareA]
  const specB = MODEL_SPECS[compareB]
  const costA = specA ? (specA.inputPer1M * inputM + specA.outputPer1M * outputM) : 0
  const costB = specB ? (specB.inputPer1M * inputM + specB.outputPer1M * outputM) : 0

  const modelNames = Object.keys(MODEL_SPECS)

  return (
    <div className="fade-in">
      <Breadcrumb crumbs={[{ label: 'AI Spend Management', path: '/ai-costs' }, { label: 'Model Comparison' }]} />

      <PageHeader
        title="AI Model Comparison"
        description="Cost explorer, approval status, and side-by-side cost calculator"
        actions={
          <Button variant="secondary" icon={<BarChart3 size={14} />}>Export report</Button>
        }
      />

      <div style={{ marginBottom: 20 }}>
        <Tabs
          tabs={[
            { id: 'explorer', label: 'Cost Explorer' },
            { id: 'compare',  label: 'Compare Models' },
            { id: 'scatter',  label: 'Cost vs Quality' }
          ]}
          active={tab}
          onChange={setTab}
        />
      </div>

      {/* ── Cost Explorer ── */}
      {tab === 'explorer' && (
        <Card style={{ padding: 20 }}>
          <SectionHeader title="All Models — MTD Usage & Approval Status" subtitle="Click a row to view details" />
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  {['Model', 'Provider', 'MTD Cost', 'Requests', 'Cost / 1K req', 'Approval'].map(h => (
                    <th key={h} style={{ padding: '7px 10px', textAlign: 'left', fontWeight: 600, fontSize: '10.5px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', background: 'var(--gray05)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ALL_MODELS.sort((a, b) => b.mtdCost - a.mtdCost).map((m, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--color-border)', background: m.status === 'unapproved' ? '#FFF8F8' : undefined }}
                    onMouseEnter={e => ((e.currentTarget as HTMLTableRowElement).style.background = m.status === 'unapproved' ? '#FFF0F0' : 'var(--gray05)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLTableRowElement).style.background = m.status === 'unapproved' ? '#FFF8F8' : '')}
                  >
                    <td style={{ padding: '10px 10px', fontWeight: 600 }}>
                      {m.status === 'unapproved' && <span style={{ marginRight: 5 }}>🔴</span>}
                      {m.model}
                    </td>
                    <td style={{ padding: '10px 10px' }}><ProviderChip provider={m.provider} /></td>
                    <td style={{ padding: '10px 10px', fontWeight: 700 }}>{fmtUSD(m.mtdCost)}</td>
                    <td style={{ padding: '10px 10px', color: 'var(--color-text-secondary)' }}>{fmtTokens(m.requests)}</td>
                    <td style={{ padding: '10px 10px', color: 'var(--color-text-secondary)', fontFamily: 'monospace' }}>${(m.costPer1k * 1000).toFixed(4)}</td>
                    <td style={{ padding: '10px 10px' }}><ApprovalBadge status={m.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Unapproved model callout */}
          <div style={{ marginTop: 16, padding: '14px', background: '#FFF8F8', border: '1px solid var(--red20)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--red90)', marginBottom: 4 }}>🔴 Action Required — Unapproved Model Detected</div>
            <div style={{ fontSize: '12px', color: 'var(--red70)', marginBottom: 10 }}>
              <strong>Gemini 1.5 Pro</strong> is being actively called by Platform Team and ML Engineering without approval. $1,600 spend MTD.
              <br />Approved models must be listed in the <code>ai-governance/approved-models.yaml</code> policy file and reviewed quarterly.
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="danger" size="sm">Request Approval</Button>
              <Button variant="secondary" size="sm">Block API calls</Button>
              <Button variant="ghost" size="sm">Dismiss</Button>
            </div>
          </div>
        </Card>
      )}

      {/* ── Compare Models ── */}
      {tab === 'compare' && (
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16 }}>
          <Card style={{ padding: 20 }}>
            <SectionHeader title="Calculator Inputs" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 5 }}>Model A</label>
                <select value={compareA} onChange={e => setCompareA(e.target.value)} style={{ width: '100%', padding: '7px 10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: 'var(--font-size-sm)', background: 'var(--color-surface)' }}>
                  {modelNames.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 5 }}>Model B</label>
                <select value={compareB} onChange={e => setCompareB(e.target.value)} style={{ width: '100%', padding: '7px 10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: 'var(--font-size-sm)', background: 'var(--color-surface)' }}>
                  {modelNames.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div style={{ height: 1, background: 'var(--color-border)' }} />
              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 5 }}>Input Tokens (M/month)</label>
                <input type="number" value={inputM} min={1} max={10000} onChange={e => setInputM(Number(e.target.value))} style={{ width: '100%', padding: '7px 10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: 'var(--font-size-sm)' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 5 }}>Output Tokens (M/month)</label>
                <input type="number" value={outputM} min={1} max={5000} onChange={e => setOutputM(Number(e.target.value))} style={{ width: '100%', padding: '7px 10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: 'var(--font-size-sm)' }} />
              </div>
            </div>
          </Card>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Cost summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[{ name: compareA, cost: costA, spec: specA }, { name: compareB, cost: costB, spec: specB }].map(m => (
                <Card key={m.name} style={{ padding: 20 }}>
                  <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: 4 }}>{m.name}</div>
                  <div style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--color-primary)', marginBottom: 4 }}>${costA === costB ? '' : m.cost < (m.name === compareA ? costB : costA) ? '🏆 ' : ''}{m.cost.toFixed(0)}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: 12 }}>per month at {inputM}M in / {outputM}M out tokens</div>
                  {m.spec && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {[
                        { label: 'Input price', val: `$${m.spec.inputPer1M}/1M tokens` },
                        { label: 'Output price', val: `$${m.spec.outputPer1M}/1M tokens` },
                        { label: 'Context window', val: `${m.spec.contextK}K tokens` },
                        { label: 'Latency (p50)', val: m.spec.latencyMs + ' ms' },
                        { label: 'Quality score', val: `${m.spec.quality}/100` },
                      ].map(r => (
                        <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                          <span style={{ color: 'var(--color-text-secondary)' }}>{r.label}</span>
                          <span style={{ fontWeight: 600 }}>{r.val}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {/* Savings callout */}
            {costA !== costB && (
              <Card style={{ padding: 16, background: costA < costB ? 'var(--green10)' : 'var(--blue00)', border: `1px solid ${costA < costB ? 'var(--green20)' : 'var(--blue20)'}` }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: costA < costB ? 'var(--green90)' : 'var(--blue65)' }}>
                  {costA < costB ? `${compareA} is ${fmtUSD(costB - costA)} cheaper/month` : `${compareB} is ${fmtUSD(costA - costB)} cheaper/month`}
                  {' '}— that's {fmtUSD(Math.abs(costA - costB) * 12)}/year
                </div>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* ── Scatter plot ── */}
      {tab === 'scatter' && (
        <Card style={{ padding: 20 }}>
          <SectionHeader title="Cost vs Quality" subtitle="Bubble size = monthly request volume. Bottom-right is best value." />
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid stroke="var(--gray15)" />
              <XAxis type="number" dataKey="cost" name="Input $/1M tokens" label={{ value: 'Input cost per 1M tokens ($)', position: 'insideBottom', offset: -10, fontSize: 11, fill: 'var(--gray50)' }} tick={{ fontSize: 11, fill: 'var(--gray50)' }} />
              <YAxis type="number" dataKey="quality" domain={[65, 100]} name="Quality Score" label={{ value: 'Quality Score', angle: -90, position: 'insideLeft', fontSize: 11, fill: 'var(--gray50)' }} tick={{ fontSize: 11, fill: 'var(--gray50)' }} />
              <ZAxis type="number" dataKey="volume" range={[40, 400]} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                const d = payload[0].payload
                return (
                  <div style={{ background: 'var(--navy80)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
                    <div style={{ color: '#fff', fontWeight: 700, marginBottom: 4 }}>{d.name}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>Input: ${d.cost}/1M · Quality: {d.quality} · Volume: {d.volume.toFixed(1)}M req/mo</div>
                    {d.status === 'unapproved' && <div style={{ color: '#FCA5A5', fontSize: '11px', marginTop: 3 }}>⚠ UNAPPROVED MODEL</div>}
                  </div>
                )
              }} />
              <Scatter
                data={scatterData}
                fill="#fff"
                shape={(props: any) => {
                  const { cx, cy, r, payload } = props
                  const color = PROVIDER_COLORS[payload.provider] ?? '#697077'
                  const isUnapproved = payload.status === 'unapproved'
                  return (
                    <g>
                      <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity={0.75} stroke={isUnapproved ? '#EF4444' : color} strokeWidth={isUnapproved ? 2.5 : 1} />
                      <text x={cx} y={cy - r - 4} textAnchor="middle" fontSize={9} fill="var(--gray70)">{payload.name.split(' ')[0]}</text>
                    </g>
                  )
                }}
              />
            </ScatterChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
            {Object.entries(PROVIDER_COLORS).map(([p, c]) => (
              <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
                <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>{p}</span>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #EF4444', background: 'transparent' }} />
              <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Unapproved</span>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
