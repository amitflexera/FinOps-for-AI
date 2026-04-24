import React, { useState } from 'react'
import { Breadcrumb } from '../App'
import { Card, SectionHeader, Badge, PageHeader, Button, ProviderChip } from '../components/ui'
import { GPU_INSTANCES, fmtUSD } from '../data/mock'
import { TrendingDown, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react'

type AcceptState = 'pending' | 'accepted' | 'snoozed'

export function RecommendationsScreen() {
  const [expanded, setExpanded] = useState<string | null>(null)
  const [states, setStates] = useState<Record<string, AcceptState>>({})

  const recs = GPU_INSTANCES.filter(i => i.recommendation)
  const totalSavings = recs.reduce((s, i) => s + (i.recommendation?.savings ?? 0), 0)
  const accepted = Object.values(states).filter(s => s === 'accepted').length
  const acceptedSavings = recs.filter(r => states[r.id] === 'accepted').reduce((s, r) => s + (r.recommendation?.savings ?? 0), 0)

  return (
    <div className="fade-in">
      <Breadcrumb crumbs={[{ label: 'AI Spend Management', path: '/ai-costs' }, { label: 'Rightsizing' }]} />

      <PageHeader
        title="GPU Rightsizing Recommendations"
        description="Optimise AI infrastructure cost based on utilisation patterns"
        actions={
          <Button variant="primary" icon={<CheckCircle size={14} />}
            onClick={() => { const s: Record<string, AcceptState> = {}; recs.forEach(r => { s[r.id] = 'accepted' }); setStates(s) }}
          >
            Accept All ({recs.length})
          </Button>
        }
      />

      {/* Summary bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Potential Savings', value: fmtUSD(totalSavings) + '/mo', sub: `${fmtUSD(totalSavings * 12)}/year`, accent: 'var(--green10)', border: 'var(--green20)' },
          { label: 'Recommendations', value: `${recs.length}`, sub: `${GPU_INSTANCES.filter(i => !i.recommendation).length} healthy instances` },
          { label: 'Accepted', value: `${accepted}`, sub: accepted > 0 ? `${fmtUSD(acceptedSavings)}/mo` : 'None yet' },
          { label: 'Confidence', value: `${recs.filter(r => r.recommendation?.confidence === 'high').length} High`, sub: `${recs.filter(r => r.recommendation?.confidence === 'medium').length} Medium` },
        ].map(s => (
          <div key={s.label} style={{ padding: '16px', background: s.accent ?? 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: `1px solid ${s.border ?? 'var(--color-border)'}`, boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 2 }}>{s.value}</div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Recommendation cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {recs.map(inst => {
          const r = inst.recommendation!
          const state = states[inst.id] ?? 'pending'
          const isOpen = expanded === inst.id

          return (
            <Card key={inst.id} style={{ overflow: 'hidden', opacity: state === 'snoozed' ? 0.55 : 1 }}>
              <div
                onClick={() => setExpanded(isOpen ? null : inst.id)}
                style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.background = 'var(--gray05)')}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.background = '')}
              >
                {/* Confidence dot */}
                <div style={{ width: 10, height: 10, borderRadius: '50%', flexShrink: 0, background: r.confidence === 'high' ? 'var(--green50)' : 'var(--gold70)' }} />

                {/* Instance info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '13px', fontWeight: 700 }}>{inst.type}</span>
                    <ProviderChip provider={inst.provider} />
                    <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{inst.region}</span>
                    <Badge label={`${inst.avg7dUtil}% util`} variant={inst.avg7dUtil < 10 ? 'danger' : 'warning'} size="xs" />
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
                    {r.type === 'stop' ? '⛔ Stop instance — no active workloads detected' : `⬇ Rightsize to ${r.target}`}
                  </div>
                </div>

                {/* Cost & savings */}
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>{fmtUSD(inst.mtdCost)}/mo current</div>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--green70)' }}>Save {fmtUSD(r.savings)}/mo</div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }} onClick={e => e.stopPropagation()}>
                  {state === 'pending' ? (
                    <>
                      <Button size="sm" variant="primary" icon={<CheckCircle size={12} />}
                        onClick={() => setStates(s => ({ ...s, [inst.id]: 'accepted' }))}
                      >Accept</Button>
                      <Button size="sm" variant="ghost"
                        onClick={() => setStates(s => ({ ...s, [inst.id]: 'snoozed' }))}
                      >Snooze 7d</Button>
                    </>
                  ) : state === 'accepted' ? (
                    <Badge label="✓ Accepted" variant="success" />
                  ) : (
                    <Badge label="⏸ Snoozed" variant="warning" />
                  )}
                </div>

                {isOpen ? <ChevronUp size={16} color="var(--gray40)" /> : <ChevronDown size={16} color="var(--gray40)" />}
              </div>

              {/* Expanded detail */}
              {isOpen && (
                <div style={{ padding: '0 20px 20px', borderTop: '1px solid var(--color-border)', background: 'var(--gray05)' }}>
                  <div style={{ paddingTop: 16 }}>
                    <SectionHeader title="Recommendation Detail" />
                    <div style={{ fontSize: '13px', color: 'var(--color-text-primary)', lineHeight: 1.6, marginBottom: 14 }}>
                      {r.reason}
                    </div>

                    {/* Before / After */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
                      <div style={{ padding: '14px', background: '#FFF8F8', border: '1px solid var(--red20)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--red90)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Current</div>
                        <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '14px', marginBottom: 2 }}>{inst.type}</div>
                        <div style={{ fontSize: '12px', color: 'var(--red70)' }}>{fmtUSD(inst.mtdCost)}/month</div>
                        <div style={{ fontSize: '12px', color: 'var(--gray60)' }}>Avg util: {inst.avg7dUtil}%</div>
                      </div>
                      {r.target && (
                        <div style={{ padding: '14px', background: 'var(--green10)', border: '1px solid var(--green20)', borderRadius: 'var(--radius-md)' }}>
                          <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--green90)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Recommended</div>
                          <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '14px', marginBottom: 2 }}>{r.target}</div>
                          <div style={{ fontSize: '12px', color: 'var(--green70)' }}>{fmtUSD(inst.mtdCost - r.savings)}/month</div>
                          <div style={{ fontSize: '12px', color: 'var(--green90)', fontWeight: 700 }}>Save {fmtUSD(r.savings)}/mo</div>
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: 8 }}>
                      <Button size="sm" variant="primary" icon={<TrendingDown size={12} />}
                        onClick={() => setStates(s => ({ ...s, [inst.id]: 'accepted' }))}
                      >Accept — Save {fmtUSD(r.savings)}/mo</Button>
                      <Button size="sm" variant="secondary">View Instance →</Button>
                      <Button size="sm" variant="ghost">Snooze 30 days</Button>
                      <Button size="sm" variant="ghost">Dismiss</Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Healthy instances */}
      <div style={{ marginTop: 24 }}>
        <SectionHeader title="Well-Utilised Instances" subtitle="No action needed" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {GPU_INSTANCES.filter(i => !i.recommendation).map(inst => (
            <div key={inst.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <CheckCircle size={16} color="var(--green50)" />
              <div style={{ flex: 1 }}>
                <span style={{ fontFamily: 'monospace', fontSize: '12.5px', fontWeight: 600 }}>{inst.type}</span>
                <ProviderChip provider={inst.provider} />
                <span style={{ marginLeft: 8, fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>{inst.region}</span>
              </div>
              <Badge label={`${inst.avg7dUtil}% avg util`} variant="success" size="xs" />
              <span style={{ fontWeight: 700, fontSize: '13px' }}>{fmtUSD(inst.mtdCost)}/mo</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
