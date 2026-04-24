import React from 'react'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Sparkles, TrendingUp, AlertTriangle } from 'lucide-react'
import { KpiCard, Card, SectionHeader, AlertStrip, Badge, DomainBadge, Button, PageHeader, fmt$, fmtPct, AIInsightBadge } from '../components/ui'
import { UNIFIED_TOTAL, DOMAIN_SUMMARIES, UNIFIED_TREND, TOP_COST_DRIVERS_UNIFIED, UNIFIED_ANOMALIES, COST_CHAINS } from '../data/unified'

export function UnifiedOverview() {
  const nav = useNavigate()

  return (
    <div className="fade-in">
      <PageHeader
        title="AI Costs — Overview"
        description="Unified view across all AI spend domains"
        actions={<>
          <Badge label={`Updated ${new Date(UNIFIED_TOTAL.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`} variant="default" />
          <Button variant="secondary" icon={<TrendingUp size={14} />}>Export</Button>
        </>}
      />

      {/* L1 — KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard
          title="Total AI Spend MTD"
          value={fmt$(UNIFIED_TOTAL.mtd)}
          delta={UNIFIED_TOTAL.delta}
          deltaLabel="vs. prior month"
          accent="var(--color-primary)"
        />
        {DOMAIN_SUMMARIES.map(d => (
          <KpiCard
            key={d.key}
            title={d.domain}
            value={fmt$(d.mtd)}
            delta={d.delta}
            deltaLabel={d.topDriver}
            accent={d.color}
            action={{ label: `View ${d.domain} →`, onClick: () => nav(d.route) }}
          />
        ))}
      </div>

      {/* Anomaly Strip */}
      {UNIFIED_ANOMALIES.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
          {UNIFIED_ANOMALIES.map(a => (
            <AlertStrip
              key={a.id}
              severity={a.severity}
              message={`${a.domain}: ${a.message}`}
              onAction={() => nav(a.route)}
              actionLabel="Investigate →"
            />
          ))}
        </div>
      )}

      {/* L2 — Trend + Top Drivers + Cost Chains */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        {/* Stacked Area Chart */}
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Cost Trend by Domain" subtitle="30-day rolling view" />
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={UNIFIED_TREND}>
              <defs>
                <linearGradient id="g-clouds" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FF9900" stopOpacity={0.3} /><stop offset="95%" stopColor="#FF9900" stopOpacity={0} /></linearGradient>
                <linearGradient id="g-platforms" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10A37F" stopOpacity={0.3} /><stop offset="95%" stopColor="#10A37F" stopOpacity={0} /></linearGradient>
                <linearGradient id="g-saas" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0078D4" stopOpacity={0.3} /><stop offset="95%" stopColor="#0078D4" stopOpacity={0} /></linearGradient>
                <linearGradient id="g-obs" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#632CA6" stopOpacity={0.3} /><stop offset="95%" stopColor="#632CA6" stopOpacity={0} /></linearGradient>
                <linearGradient id="g-data" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FF3621" stopOpacity={0.3} /><stop offset="95%" stopColor="#FF3621" stopOpacity={0} /></linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={4} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: number) => fmt$(v)} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="publicClouds" name="Public Clouds" stackId="1" stroke="#FF9900" fill="url(#g-clouds)" />
              <Area type="monotone" dataKey="platforms" name="AI Platforms" stackId="1" stroke="#10A37F" fill="url(#g-platforms)" />
              <Area type="monotone" dataKey="saas" name="SaaS AI" stackId="1" stroke="#0078D4" fill="url(#g-saas)" />
              <Area type="monotone" dataKey="observability" name="Observability" stackId="1" stroke="#632CA6" fill="url(#g-obs)" />
              <Area type="monotone" dataKey="dataClouds" name="Data Clouds" stackId="1" stroke="#FF3621" fill="url(#g-data)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Cost Chains */}
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="AI Cost Chains" subtitle="Cross-domain service cost mapping" action={<AIInsightBadge />} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {COST_CHAINS.map(chain => (
              <div key={chain.id} style={{ padding: '12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--gray05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>{chain.service}</span>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--gray100)' }}>{fmt$(chain.total)}/mo</span>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {chain.segments.map((seg, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <span style={{ color: 'var(--gray40)', fontSize: '12px', alignSelf: 'center' }}>→</span>}
                      <span style={{
                        fontSize: '11px', padding: '3px 8px', borderRadius: 'var(--radius-sm)',
                        background: 'var(--white)', border: '1px solid var(--color-border)',
                      }}>
                        <DomainBadge domain={seg.domain} /> {seg.label} <strong>{fmt$(seg.cost)}</strong>
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Cost Drivers Table */}
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Top Cost Drivers" subtitle="Ranked across all domains" />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
            <thead>
              <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                {['#', 'Source', 'Domain', 'MTD Cost', 'Δ vs Prior', ''].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: h === 'MTD Cost' || h === 'Δ vs Prior' ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOP_COST_DRIVERS_UNIFIED.map((d, i) => (
                <tr key={i} onClick={() => nav(d.route)} style={{ borderBottom: '1px solid var(--color-border)', cursor: 'pointer', transition: 'background 0.1s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--gray05)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '')}>
                  <td style={{ padding: '10px 12px', color: 'var(--gray50)', fontWeight: 600 }}>{i + 1}</td>
                  <td style={{ padding: '10px 12px', fontWeight: 500 }}>{d.name}</td>
                  <td style={{ padding: '10px 12px' }}><DomainBadge domain={d.domain} /></td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(d.mtd)}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                    <span style={{ color: d.delta > 0 ? 'var(--red70)' : d.delta < 0 ? 'var(--green70)' : 'var(--gray50)', fontWeight: 600, fontSize: '12px' }}>
                      {d.delta > 0 ? '+' : ''}{d.delta.toFixed(1)}%
                    </span>
                  </td>
                  <td style={{ padding: '10px 12px', color: 'var(--blue55)', fontSize: '12px' }}>Investigate →</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
