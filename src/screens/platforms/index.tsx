import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, ScatterChart, Scatter, ZAxis, CartesianGrid, Cell } from 'recharts'
import { KpiCard, Card, SectionHeader, Badge, ProviderChip, ApprovalBadge, PageHeader, Button, Tabs, fmt$, fmtNum } from '../../components/ui'
import { PLATFORMS_SUMMARY, API_PROVIDERS, ALL_MODELS, MODEL_SPECS, PLATFORMS_TREND } from '../../data/platforms'

export function PlatformsOverview() {
  const nav = useNavigate()
  return (
    <div className="fade-in">
      <PageHeader title="AI Platforms" description="LLM API costs across OpenAI, Anthropic, Azure OpenAI, Bedrock, Vertex" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Total LLM API Spend" value={fmt$(PLATFORMS_SUMMARY.totalMTD)} delta={PLATFORMS_SUMMARY.delta} deltaLabel="vs. prior" accent="var(--color-openai)" />
        {API_PROVIDERS.map(p => (
          <KpiCard key={p.id} title={p.name} value={fmt$(p.mtdCost)} delta={p.delta} action={{ label: 'View detail →', onClick: () => nav(`/ai-costs/platforms/${p.id}`) }} />
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Cost Trend by Provider" />
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={PLATFORMS_TREND}>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: number) => fmt$(v)} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="azureOpenai" name="Azure OpenAI" stroke="#0078D4" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="openai" name="OpenAI" stroke="#10A37F" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="anthropic" name="Anthropic" stroke="#D97706" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="bedrock" name="Bedrock" stroke="#FF9900" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="vertex" name="Vertex AI" stroke="#4285F4" strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Token Economics" subtitle="Input vs. output cost split by provider" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {API_PROVIDERS.map(p => {
              const totalIn = p.models.reduce((s, m) => s + m.inputTokens, 0)
              const totalOut = p.models.reduce((s, m) => s + m.outputTokens, 0)
              const total = totalIn + totalOut
              const inPct = total > 0 ? (totalIn / total) * 100 : 50
              return (
                <div key={p.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 500 }}>{p.name}</span>
                    <span style={{ fontSize: '11px', color: 'var(--gray60)' }}>{fmtNum(totalIn)} in / {fmtNum(totalOut)} out</span>
                  </div>
                  <div style={{ display: 'flex', height: '8px', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div style={{ width: `${inPct}%`, background: 'var(--blue50)' }} />
                    <div style={{ width: `${100 - inPct}%`, background: 'var(--gold50)' }} />
                  </div>
                </div>
              )
            })}
            <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: 'var(--gray60)', marginTop: '4px' }}>
              <span><span style={{ display: 'inline-block', width: 8, height: 8, background: 'var(--blue50)', borderRadius: 2, marginRight: 4 }} />Input tokens</span>
              <span><span style={{ display: 'inline-block', width: 8, height: 8, background: 'var(--gold50)', borderRadius: 2, marginRight: 4 }} />Output tokens</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Models Table */}
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="All Models" subtitle="Across all providers" action={<Button size="sm" onClick={() => nav('/ai-costs/platforms/compare')}>Compare Models →</Button>} />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Model', 'Provider', 'MTD Cost', 'Requests', 'Cost/1K Req', 'Status'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['MTD Cost', 'Requests', 'Cost/1K Req'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ALL_MODELS.map(m => (
              <tr key={m.model} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '10px 12px', fontWeight: 500 }}>{m.model}</td>
                <td style={{ padding: '10px 12px' }}><ProviderChip provider={m.provider} /></td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(m.mtdCost)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right' }}>{fmtNum(m.requests)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>${m.costPer1k.toFixed(4)}</td>
                <td style={{ padding: '10px 12px' }}><ApprovalBadge status={m.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function ProviderDetailScreen({ providerId }: { providerId: string }) {
  const provider = API_PROVIDERS.find(p => p.id === providerId) ?? API_PROVIDERS[0]
  const [tab, setTab] = useState('models')

  return (
    <div className="fade-in">
      <PageHeader title={provider.name} description={`${provider.deployment} · ${provider.models.length} models`} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="MTD Cost" value={fmt$(provider.mtdCost)} delta={provider.delta} deltaLabel="vs. prior" />
        <KpiCard title="Total Requests" value={fmtNum(provider.models.reduce((s, m) => s + m.requests, 0))} />
        <KpiCard title="Models" value={String(provider.models.length)} />
      </div>

      <Tabs tabs={[{ id: 'models', label: 'Models' }, { id: 'teams', label: 'Team Attribution' }]} active={tab} onChange={setTab} />

      <div style={{ marginTop: '16px' }}>
        {tab === 'models' && (
          <Card style={{ padding: '20px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  {['Model', 'MTD Cost', 'Input Tokens', 'Output Tokens', 'Cost/1M In', 'Cost/1M Out', 'Requests', 'Status'].map(h => (
                    <th key={h} style={{ padding: '8px 12px', textAlign: ['MTD Cost', 'Input Tokens', 'Output Tokens', 'Cost/1M In', 'Cost/1M Out', 'Requests'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {provider.models.map(m => (
                  <tr key={m.model} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 500 }}>{m.model}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(m.mtdCost)}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>{fmtNum(m.inputTokens)}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>{fmtNum(m.outputTokens)}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>${m.costIn.toFixed(2)}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>${m.costOut.toFixed(2)}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>{fmtNum(m.requests)}</td>
                    <td style={{ padding: '10px 12px' }}><ApprovalBadge status={m.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {tab === 'teams' && (
          <Card style={{ padding: '20px' }}>
            <SectionHeader title="Team Attribution" />
            {provider.teamAttribution.map(t => (
              <div key={t.team} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>{t.team}</span>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>{fmt$(t.cost)} ({(t.pct * 100).toFixed(0)}%)</span>
                </div>
                <div style={{ height: '8px', background: 'var(--gray15)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ width: `${t.pct * 100}%`, height: '100%', background: provider.color, borderRadius: 'var(--radius-full)' }} />
                </div>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  )
}

export function ModelComparisonScreen() {
  const [modelA, setModelA] = useState('GPT-4o')
  const [modelB, setModelB] = useState('GPT-4o-mini')
  const specA = MODEL_SPECS[modelA]
  const specB = MODEL_SPECS[modelB]
  const modelNames = Object.keys(MODEL_SPECS)

  // Calculate monthly cost for 120K requests/day, 500 avg tokens
  const dailyReq = 120_000
  const avgTokens = 500
  const calcMonthly = (spec: typeof specA) => {
    const inputCost = (dailyReq * avgTokens * 30 * spec.inputPer1M) / 1_000_000
    const outputCost = (dailyReq * (avgTokens * 0.3) * 30 * spec.outputPer1M) / 1_000_000
    return inputCost + outputCost
  }
  const costA = specA ? calcMonthly(specA) : 0
  const costB = specB ? calcMonthly(specB) : 0
  const savings = costA - costB
  const savingsPct = costA > 0 ? ((savings / costA) * 100) : 0

  const scatterData = modelNames.filter(n => MODEL_SPECS[n]).map(n => ({
    name: n,
    quality: MODEL_SPECS[n].quality,
    costPer1M: MODEL_SPECS[n].inputPer1M,
    monthly: calcMonthly(MODEL_SPECS[n]),
  }))

  return (
    <div className="fade-in">
      <PageHeader title="Model Comparison" description="Side-by-side cost-performance analysis" />

      <Card style={{ padding: '20px', marginBottom: '20px' }}>
        <SectionHeader title="Compare Two Models" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', gap: '20px', alignItems: 'start' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--gray60)', marginBottom: '6px', display: 'block' }}>Model A</label>
            <select value={modelA} onChange={e => setModelA(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: 'var(--font-size-sm)' }}>
              {modelNames.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            {specA && (
              <div style={{ marginTop: '12px', fontSize: '13px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div><span style={{ color: 'var(--gray60)' }}>Input/1M:</span> <strong>${specA.inputPer1M}</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Output/1M:</span> <strong>${specA.outputPer1M}</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Context:</span> <strong>{specA.contextK}K</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Quality:</span> <strong>{specA.quality}/100</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Latency:</span> <strong>{specA.latencyMs}ms</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Est. monthly:</span> <strong style={{ color: 'var(--red70)' }}>{fmt$(costA)}</strong></div>
                </div>
              </div>
            )}
          </div>
          <div style={{ textAlign: 'center', paddingTop: '28px' }}>
            <span style={{ fontSize: '20px' }}>⇄</span>
          </div>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--gray60)', marginBottom: '6px', display: 'block' }}>Model B</label>
            <select value={modelB} onChange={e => setModelB(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: 'var(--font-size-sm)' }}>
              {modelNames.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            {specB && (
              <div style={{ marginTop: '12px', fontSize: '13px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div><span style={{ color: 'var(--gray60)' }}>Input/1M:</span> <strong>${specB.inputPer1M}</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Output/1M:</span> <strong>${specB.outputPer1M}</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Context:</span> <strong>{specB.contextK}K</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Quality:</span> <strong>{specB.quality}/100</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Latency:</span> <strong>{specB.latencyMs}ms</strong></div>
                  <div><span style={{ color: 'var(--gray60)' }}>Est. monthly:</span> <strong style={{ color: 'var(--green70)' }}>{fmt$(costB)}</strong></div>
                </div>
              </div>
            )}
          </div>
        </div>
        {savings > 0 && (
          <div style={{ marginTop: '16px', padding: '12px 16px', background: 'var(--green10)', borderRadius: 'var(--radius-md)', border: '1px solid var(--green20)' }}>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--green90)' }}>
              💰 Switching from <strong>{modelA}</strong> to <strong>{modelB}</strong> saves <strong>{fmt$(savings)}/month</strong> ({savingsPct.toFixed(0)}% reduction)
              {specA && specB && <span style={{ color: 'var(--gold90)', marginLeft: '12px' }}>Quality delta: {specA.quality - specB.quality} points</span>}
            </span>
          </div>
        )}
      </Card>

      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Cost vs. Quality" subtitle="All models — bubble size = monthly estimated cost" />
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--gray15)" />
            <XAxis dataKey="quality" name="Quality Score" tick={{ fontSize: 11 }} tickLine={false} label={{ value: 'Quality Score', position: 'insideBottom', offset: -5, style: { fontSize: 11 } }} />
            <YAxis dataKey="costPer1M" name="Cost/1M Input" tick={{ fontSize: 11 }} tickLine={false} tickFormatter={v => `$${v}`} label={{ value: '$/1M Input', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
            <ZAxis dataKey="monthly" range={[40, 400]} />
            <Tooltip content={({ payload }) => {
              if (!payload?.length) return null
              const d = payload[0].payload
              return (
                <div style={{ background: 'var(--navy80)', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ fontWeight: 600, marginBottom: '4px' }}>{d.name}</div>
                  <div>Quality: {d.quality} · Cost/1M: ${d.costPer1M} · Est: {fmt$(d.monthly)}/mo</div>
                </div>
              )
            }} />
            <Scatter data={scatterData} fill="var(--blue50)">
              {scatterData.map((d, i) => (
                <Cell key={i} fill={d.name === modelA ? '#EF4444' : d.name === modelB ? '#22C55E' : 'var(--blue50)'} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
