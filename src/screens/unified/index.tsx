import React from 'react'
import { useNavigate } from 'react-router-dom'
import { KpiCard, Card, SectionHeader, PageHeader, DomainBadge, Badge, fmt$, fmtNum } from '../../components/ui'
import { UNIFIED_TOTAL, DOMAIN_SUMMARIES, COST_CHAINS } from '../../data/unified'

export function CostChainExplorer() {
  const nav = useNavigate()
  return (
    <div className="fade-in">
      <PageHeader title="Cost Chain Explorer" description="End-to-end cost tracking across domains for AI-powered services" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Total AI Spend" value={fmt$(UNIFIED_TOTAL.mtd)} subtitle="Across all domains" />
        <KpiCard title="Cost Chains Tracked" value={String(COST_CHAINS.length)} />
        <KpiCard title="Highest Chain" value={fmt$(Math.max(...COST_CHAINS.map(c => c.total)))} subtitle={COST_CHAINS.reduce((m, c) => c.total > m.total ? c : m, COST_CHAINS[0]).service} />
      </div>

      {/* Cost Chains */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {COST_CHAINS.map(chain => (
          <Card key={chain.id} style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>{chain.service}</h3>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{fmt$(chain.total)}</div>
                <div style={{ fontSize: '11px', color: 'var(--gray60)' }}>monthly total</div>
              </div>
            </div>

            {/* Chain visualization */}
            <div style={{ display: 'flex', alignItems: 'stretch', gap: '0', overflow: 'auto' }}>
              {chain.segments.map((seg, i) => (
                <React.Fragment key={seg.label}>
                  <div style={{
                    flex: '1 1 0',
                    padding: '12px 16px',
                    background: 'var(--gray05)',
                    borderRadius: i === 0 ? '8px 0 0 8px' : i === chain.segments.length - 1 ? '0 8px 8px 0' : '0',
                    border: '1px solid var(--color-border)',
                    borderLeft: i > 0 ? 'none' : undefined,
                    minWidth: '140px',
                    position: 'relative'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <DomainBadge domain={seg.domain} />
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '13px', marginBottom: '2px' }}>{seg.label}</div>
                    <div style={{ fontSize: '16px', fontWeight: 700, fontFamily: 'monospace' }}>{fmt$(seg.cost)}</div>
                    {/* Cost proportion bar */}
                    <div style={{ marginTop: '6px', height: '4px', background: 'var(--gray15)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ width: `${(seg.cost / chain.total) * 100}%`, height: '100%', background: 'var(--blue50)', borderRadius: '2px' }} />
                    </div>
                    <div style={{ fontSize: '10px', color: 'var(--gray60)', marginTop: '2px' }}>{((seg.cost / chain.total) * 100).toFixed(0)}% of chain</div>
                  </div>
                  {i < chain.segments.length - 1 && (
                    <div style={{ display: 'flex', alignItems: 'center', margin: '0 -1px', zIndex: 1 }}>
                      <span style={{ fontSize: '18px', color: 'var(--blue50)' }}>→</span>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function ExecutiveSummary() {
  return (
    <div className="fade-in">
      <PageHeader title="Executive Summary" description="CFO-level view of all AI spend across the organisation" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '24px' }}>
        <KpiCard title="Total AI Spend MTD" value={fmt$(UNIFIED_TOTAL.mtd)} accent="var(--blue60)" />
        {DOMAIN_SUMMARIES.map(d => (
          <KpiCard key={d.domain} title={d.domain} value={fmt$(d.mtd)} delta={d.delta} deltaLabel="vs. prior" />
        ))}
      </div>

      {/* Domain cards */}
      <Card style={{ padding: '20px', marginBottom: '20px' }}>
        <SectionHeader title="Domain Spend Distribution" />
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px', height: '200px', padding: '0 20px' }}>
          {DOMAIN_SUMMARIES.map(d => {
            const maxCost = Math.max(...DOMAIN_SUMMARIES.map(x => x.mtd))
            const heightPct = (d.mtd / maxCost) * 100
            return (
              <div key={d.domain} style={{ flex: '1 1 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>{fmt$(d.mtd)}</div>
                <div style={{ width: '100%', maxWidth: '80px', height: `${heightPct}%`, background: d.color, borderRadius: '6px 6px 0 0', transition: 'height 0.3s ease' }} />
                <div style={{ fontSize: '11px', color: 'var(--gray60)', marginTop: '6px', textAlign: 'center', lineHeight: 1.2 }}>{d.domain}</div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Key Metrics Table */}
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Key Metrics by Domain" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Domain', 'MTD Spend', 'Δ vs Prior', 'Top Driver'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['MTD Spend', 'Δ vs Prior'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DOMAIN_SUMMARIES.map(d => (
              <tr key={d.domain} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '10px 12px' }}><DomainBadge domain={d.domain} /></td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(d.mtd)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                  <span style={{ fontWeight: 600, color: d.delta > 10 ? 'var(--red70)' : d.delta > 0 ? 'var(--gold70)' : 'var(--green70)' }}>
                    {d.delta > 0 ? '+' : ''}{d.delta}%
                  </span>
                </td>
                <td style={{ padding: '10px 12px', color: 'var(--gray60)' }}>{d.topDriver}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
