import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { KpiCard, Card, SectionHeader, Badge, PageHeader, Button, Tabs, GaugeBar, AlertStrip, fmt$, fmtNum, AIInsightBadge } from '../../components/ui'
import { OBS_SUMMARY, DATADOG_DATA, DYNATRACE_DATA, LOG_VOLUME_DATA, METRIC_CARDINALITY_DATA, OBS_TREND } from '../../data/observability'

export function ObservabilityOverview() {
  const nav = useNavigate()
  const hasLogAlert = LOG_VOLUME_DATA.some(l => l.alert)
  return (
    <div className="fade-in">
      <PageHeader title="Observability" description="Datadog, Dynatrace — logging, metrics, and tracing costs" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Total Observability Spend" value={fmt$(OBS_SUMMARY.totalMTD)} delta={OBS_SUMMARY.delta} deltaLabel="vs. prior" accent="var(--color-datadog)" />
        <KpiCard title="Datadog" value={fmt$(OBS_SUMMARY.datadog)} action={{ label: 'View detail →', onClick: () => nav('/ai-costs/observability/datadog') }} />
        <KpiCard title="Dynatrace" value={fmt$(OBS_SUMMARY.dynatrace)} action={{ label: 'View detail →', onClick: () => nav('/ai-costs/observability/dynatrace') }} />
        <KpiCard title="Log Alerts" value={String(LOG_VOLUME_DATA.filter(l => l.alert).length)} accent={hasLogAlert ? 'var(--red40)' : undefined} action={{ label: 'View logs →', onClick: () => nav('/ai-costs/observability/logs') }} />
      </div>

      {hasLogAlert && (
        <AlertStrip severity="critical" message="DEBUG logging detected in production — recommendation-engine service ingesting 500GB/day (10x normal). Estimated waste: $64,000/month." onAction={() => nav('/ai-costs/observability/logs')} actionLabel="Investigate →" />
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px', marginBottom: '20px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Cost by Signal Type" subtitle="Daily trend" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={OBS_TREND}>
              <defs>
                <linearGradient id="g-logs" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} /><stop offset="95%" stopColor="#3B82F6" stopOpacity={0} /></linearGradient>
                <linearGradient id="g-met" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} /></linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip formatter={(v: number) => fmt$(v)} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="logs" name="Logs" stackId="1" stroke="#3B82F6" fill="url(#g-logs)" />
              <Area type="monotone" dataKey="metrics" name="Metrics" stackId="1" stroke="#10B981" fill="url(#g-met)" />
              <Area type="monotone" dataKey="traces" name="Traces" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} />
              <Area type="monotone" dataKey="infra" name="Infrastructure" stackId="1" stroke="#697077" fill="#697077" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="DPS Burn Rate" subtitle="Dynatrace pool consumption" action={<Button size="sm" onClick={() => nav('/ai-costs/observability/dps')}>Detail →</Button>} />
          <div style={{ textAlign: 'center', marginBottom: '12px' }}>
            <div style={{ fontSize: '32px', fontWeight: 700, color: DYNATRACE_DATA.remainingPct < 30 ? 'var(--red70)' : 'var(--gold70)' }}>{DYNATRACE_DATA.remainingPct}%</div>
            <div style={{ fontSize: '12px', color: 'var(--gray60)' }}>Pool remaining</div>
          </div>
          <GaugeBar value={DYNATRACE_DATA.consumed} max={DYNATRACE_DATA.poolSize} label={`${fmtNum(DYNATRACE_DATA.consumed)} / ${fmtNum(DYNATRACE_DATA.poolSize)} DPS`} thresholds={{ warn: 70, danger: 90 }} />
          <div style={{ marginTop: '12px', padding: '8px', background: 'var(--gold30)', borderRadius: 'var(--radius-md)', fontSize: '12px', color: 'var(--gold90)' }}>
            ⚠️ Projected exhaustion: <strong>{DYNATRACE_DATA.projectedExhaustion}</strong> at current burn rate of {fmtNum(DYNATRACE_DATA.burnRateDaily)} DPS/day
          </div>
        </Card>
      </div>

      {/* Top Services */}
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Top Cost Services" subtitle="Datadog — by total telemetry cost" action={<Button size="sm" onClick={() => nav('/ai-costs/observability/services')}>View all →</Button>} />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Service', 'Team', 'Logs', 'Metrics', 'Traces', 'Total', 'Log Level'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['Logs', 'Metrics', 'Traces', 'Total'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DATADOG_DATA.serviceAttribution.map(s => (
              <tr key={s.service} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '12px', fontWeight: 500 }}>{s.service}</td>
                <td style={{ padding: '10px 12px' }}><Badge label={s.team} /></td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>{fmt$(s.logs)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>{fmt$(s.metrics)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>{fmt$(s.traces)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(s.total)}</td>
                <td style={{ padding: '10px 12px' }}>
                  <Badge label={s.logLevel} variant={s.logLevel === 'DEBUG' ? 'danger' : s.logLevel === 'WARN' ? 'warning' : 'success'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function DatadogScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="Datadog" description="Cost by product line and service attribution" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Datadog MTD" value={fmt$(DATADOG_DATA.totalMTD)} delta={DATADOG_DATA.delta} deltaLabel="vs. prior" accent="var(--color-datadog)" />
        {DATADOG_DATA.products.slice(0, 4).map(p => (
          <KpiCard key={p.product} title={p.product} value={fmt$(p.cost)} delta={p.delta} subtitle={`${p.pct}% of total`} />
        ))}
      </div>

      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Product Line Breakdown" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['', 'Product', 'MTD Cost', '% of Total', 'Δ vs Prior'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['MTD Cost', '% of Total', 'Δ vs Prior'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DATADOG_DATA.products.map(p => (
              <tr key={p.product} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '10px 12px', fontSize: '16px' }}>{p.icon}</td>
                <td style={{ padding: '10px 12px', fontWeight: 500 }}>{p.product}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(p.cost)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right' }}>{p.pct}%</td>
                <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                  <span style={{ fontWeight: 600, color: p.delta > 15 ? 'var(--red70)' : p.delta > 0 ? 'var(--gold70)' : 'var(--green70)' }}>
                    +{p.delta}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function DynatraceScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="Dynatrace" description="DPS consumption and capability breakdown" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Dynatrace MTD" value={fmt$(DYNATRACE_DATA.totalMTD)} delta={DYNATRACE_DATA.delta} deltaLabel="vs. prior" accent="var(--color-dynatrace)" />
        <KpiCard title="DPS Pool Balance" value={`${DYNATRACE_DATA.remainingPct}%`} subtitle={`${fmtNum(DYNATRACE_DATA.poolSize - DYNATRACE_DATA.consumed)} remaining`} />
        <KpiCard title="Burn Rate" value={`${fmtNum(DYNATRACE_DATA.burnRateDaily)}/day`} subtitle="Daily average" />
        <KpiCard title="Exhaustion Date" value={DYNATRACE_DATA.projectedExhaustion} accent="var(--red40)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="DPS by Capability" />
          {DYNATRACE_DATA.byCapability.map(c => (
            <div key={c.capability} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: 'var(--font-size-sm)' }}>{c.capability}</span>
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>{fmtNum(c.dps)} DPS ({c.pct}%)</span>
              </div>
              <div style={{ height: '6px', background: 'var(--gray15)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{ width: `${c.pct}%`, height: '100%', background: 'var(--color-dynatrace)', borderRadius: 'var(--radius-full)' }} />
              </div>
            </div>
          ))}
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Burn Rate Trend" subtitle="Daily DPS consumption" />
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={DYNATRACE_DATA.burnTrend}>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => fmtNum(v)} />
              <Tooltip formatter={(v: number) => fmtNum(v)} />
              <Line type="monotone" dataKey="daily" name="Daily DPS" stroke="var(--color-dynatrace)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}

export function LogVolumeScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="Log Volume Analysis" description="Ingestion cost by service with verbosity detection" />

      {LOG_VOLUME_DATA.filter(l => l.alert).map(l => (
        <AlertStrip key={l.service} severity="critical" message={`${l.service}: ${l.alert}. ${l.dailyGB}GB/day vs normal ${l.normalGB}GB. Savings: ${fmt$(l.savings)}/mo`} />
      ))}

      <Card style={{ padding: '20px', marginTop: '16px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Service', 'Team', 'Daily GB', 'Normal GB', 'MTD Cost', 'Log Level', 'Potential Savings', 'Action'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['Daily GB', 'Normal GB', 'MTD Cost', 'Potential Savings'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LOG_VOLUME_DATA.map(l => (
              <tr key={l.service} style={{ borderBottom: '1px solid var(--color-border)', background: l.alert ? 'var(--red05)' : '' }}>
                <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '12px', fontWeight: 500 }}>{l.service}</td>
                <td style={{ padding: '10px 12px' }}><Badge label={l.team} /></td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: l.dailyGB > l.normalGB * 2 ? 700 : 400, color: l.dailyGB > l.normalGB * 2 ? 'var(--red70)' : undefined }}>{l.dailyGB} GB</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--gray60)' }}>{l.normalGB} GB</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(l.mtdCost)}</td>
                <td style={{ padding: '10px 12px' }}>
                  <Badge label={l.logLevel} variant={l.logLevel === 'DEBUG' ? 'danger' : l.logLevel === 'WARN' ? 'warning' : 'success'} />
                </td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, color: l.savings > 0 ? 'var(--green70)' : 'var(--gray50)' }}>{l.savings > 0 ? fmt$(l.savings) : '—'}</td>
                <td style={{ padding: '10px 12px' }}>
                  {l.savings > 0 && <Button size="sm" variant="primary">Fix log level</Button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function MetricCardinalityScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="Metric Cardinality" description="High-cardinality metrics and cost impact" />

      {METRIC_CARDINALITY_DATA.filter(m => m.alert).map(m => (
        <AlertStrip key={m.metric} severity="warning" message={`${m.metric}: ${m.alert}. Impact: ${fmt$(m.mtdCost)}/mo`} />
      ))}

      <Card style={{ padding: '20px', marginTop: '16px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Metric', 'Tag Key', 'Cardinality', 'MTD Cost', 'Type', 'Action'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['Cardinality', 'MTD Cost'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {METRIC_CARDINALITY_DATA.map(m => (
              <tr key={m.metric} style={{ borderBottom: '1px solid var(--color-border)', background: m.type === 'unbounded' ? 'var(--gold30)' : '' }}>
                <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '12px', fontWeight: 500 }}>{m.metric}</td>
                <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '12px', color: 'var(--red70)' }}>{m.tagKey}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600 }}>{fmtNum(m.cardinality)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(m.mtdCost)}</td>
                <td style={{ padding: '10px 12px' }}>
                  <Badge label={m.type} variant={m.type === 'unbounded' ? 'danger' : 'default'} />
                </td>
                <td style={{ padding: '10px 12px' }}>
                  {m.type === 'unbounded' && <Button size="sm" variant="secondary">Remove tag</Button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function DPSBurnRateScreen() {
  return <DynatraceScreen />
}

export function ServiceAttributionScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="Service Cost Attribution" description="Observability cost by service and signal type" />
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Service × Signal Type Matrix" subtitle="Cost in USD" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Service', 'Team', 'Logs', 'Metrics', 'Traces', 'Total', 'Log Level'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['Logs', 'Metrics', 'Traces', 'Total'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DATADOG_DATA.serviceAttribution.map(s => (
              <tr key={s.service} style={{ borderBottom: '1px solid var(--color-border)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--gray05)')}
                onMouseLeave={e => (e.currentTarget.style.background = '')}>
                <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '12px', fontWeight: 500 }}>{s.service}</td>
                <td style={{ padding: '10px 12px' }}><Badge label={s.team} /></td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>{fmt$(s.logs)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>{fmt$(s.metrics)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>{fmt$(s.traces)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(s.total)}</td>
                <td style={{ padding: '10px 12px' }}>
                  <Badge label={s.logLevel} variant={s.logLevel === 'DEBUG' ? 'danger' : s.logLevel === 'WARN' ? 'warning' : 'success'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
