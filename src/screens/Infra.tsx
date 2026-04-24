import React, { useState } from 'react'
import { Breadcrumb } from '../App'
import { Card, SectionHeader, Badge, ProviderChip, PageHeader, AlertStrip, Button, KpiCard } from '../components/ui'
import { GPU_INSTANCES, fmtUSD } from '../data/mock'
import { Cpu, TrendingDown, CheckCircle } from 'lucide-react'

const UTIL_COLORS = ['#EF4444','#EF4444','#F97316','#F97316','#FBBF24','#FBBF24','#84CC16','#22C55E','#22C55E','#16A34A']

function UtilMiniChart({ history }: { history: number[] }) {
  const max = 100
  const w = 160, h = 36
  const pts = history.map((v, i) => `${(i / (history.length - 1)) * w},${h - (v / max) * h}`).join(' ')
  const fillPts = `0,${h} ` + pts + ` ${w},${h}`
  const avg = history.reduce((s, v) => s + v, 0) / history.length
  const color = avg < 10 ? '#EF4444' : avg < 30 ? '#F97316' : avg < 60 ? '#FBBF24' : '#22C55E'
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <polygon points={fillPts} fill={color} fillOpacity={0.12} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.5} />
      <line x1={0} y1={h - (avg / max) * h} x2={w} y2={h - (avg / max) * h} stroke={color} strokeWidth={0.8} strokeDasharray="3 2" opacity={0.6} />
    </svg>
  )
}

function UtilHeatmap({ history }: { history: number[] }) {
  return (
    <div style={{ display: 'flex', gap: '3px', flexWrap: 'wrap', maxWidth: 220 }}>
      {history.map((v, i) => {
        const idx = Math.floor((v / 100) * 9)
        const bg = v < 5 ? '#FEE2E2' : v < 15 ? '#FECACA' : v < 30 ? '#FED7AA' : v < 50 ? '#FEF3C7' : v < 70 ? '#D9F99D' : v < 85 ? '#86EFAC' : '#4ADE80'
        return (
          <div key={i} title={`${v}%`} style={{
            width: 12, height: 12, borderRadius: '2px', background: bg,
            border: '1px solid rgba(0,0,0,0.06)', cursor: 'default'
          }} />
        )
      })}
    </div>
  )
}

export function InfraScreen() {
  const [selected, setSelected] = useState<string | null>(null)

  const total = GPU_INSTANCES.reduce((s, i) => s + i.mtdCost, 0)
  const avgUtil = GPU_INSTANCES.reduce((s, i) => s + i.avg7dUtil, 0) / GPU_INSTANCES.length
  const idle = GPU_INSTANCES.filter(i => i.avg7dUtil < 15).length
  const totalSavings = GPU_INSTANCES.filter(i => i.recommendation).reduce((s, i) => s + (i.recommendation?.savings ?? 0), 0)

  const selectedInst = GPU_INSTANCES.find(i => i.id === selected)

  return (
    <div className="fade-in">
      <Breadcrumb crumbs={[{ label: 'AI Spend Management', path: '/ai-costs' }, { label: 'GPU Infrastructure' }]} />

      <PageHeader
        title="GPU Infrastructure"
        description="GPU and accelerator instance cost, utilisation, and rightsizing opportunities"
        actions={
          <Button variant="primary" icon={<TrendingDown size={14} />}>
            View {GPU_INSTANCES.filter(i => i.recommendation).length} Recommendations
          </Button>
        }
      />

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <KpiCard title="GPU Spend MTD" value={fmtUSD(total)} delta={18.1} deltaLabel="vs prior month" icon={<Cpu size={16} color="var(--color-aws)" />} iconBg="var(--color-aws-bg)" />
        <KpiCard title="Avg GPU Utilisation" value={`${avgUtil.toFixed(1)}%`} delta={-4.2} deltaLabel="7-day average" accent={avgUtil < 30 ? 'var(--gold50)' : undefined} />
        <KpiCard title="Idle / Under-used" value={`${idle} instances`} accent={idle > 0 ? 'var(--red40)' : undefined} subtitle={`<15% avg util`} />
        <KpiCard title="Potential Savings" value={fmtUSD(totalSavings)} subtitle="from rightsizing" icon={<TrendingDown size={16} color="var(--green70)" />} iconBg="var(--green10)" />
      </div>

      {/* Idle alert */}
      {idle > 0 && (
        <div style={{ marginBottom: 20 }}>
          <AlertStrip severity="critical" message={`${idle} instances with <15% GPU utilisation — ${fmtUSD(GPU_INSTANCES.filter(i => i.avg7dUtil < 15).reduce((s, i) => s + i.mtdCost, 0))} at risk this month`} actionLabel="Review recommendations →" />
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '16px' }}>
        {/* Instance table */}
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="GPU Instances" subtitle={`${GPU_INSTANCES.length} active instances across providers`} />
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  {['Instance', 'Provider', 'Region', 'MTD Cost', 'Avg Util', '7d Trend', 'Workload', 'Action'].map(h => (
                    <th key={h} style={{ padding: '7px 10px', textAlign: 'left', fontWeight: 600, fontSize: '10.5px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', background: 'var(--gray05)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {GPU_INSTANCES.map(inst => {
                  const isIdle = inst.avg7dUtil < 15
                  const isWarn = inst.avg7dUtil < 35
                  const utilColor = isIdle ? 'var(--red70)' : isWarn ? 'var(--gold70)' : 'var(--green70)'
                  return (
                    <tr key={inst.id}
                      onClick={() => setSelected(selected === inst.id ? null : inst.id)}
                      style={{ borderBottom: '1px solid var(--color-border)', cursor: 'pointer', background: selected === inst.id ? 'var(--blue00)' : isIdle ? '#FFF8F8' : undefined, transition: 'background 0.1s' }}
                      onMouseEnter={e => { if (selected !== inst.id) (e.currentTarget as HTMLTableRowElement).style.background = 'var(--gray05)' }}
                      onMouseLeave={e => { if (selected !== inst.id) (e.currentTarget as HTMLTableRowElement).style.background = isIdle ? '#FFF8F8' : '' }}
                    >
                      <td style={{ padding: '10px 10px' }}>
                        <div style={{ fontFamily: 'monospace', fontSize: '11.5px', fontWeight: 600 }}>{inst.type}</div>
                        <div style={{ fontSize: '10px', color: 'var(--gray50)' }}>{inst.id}</div>
                      </td>
                      <td style={{ padding: '10px 10px' }}><ProviderChip provider={inst.provider} /></td>
                      <td style={{ padding: '10px 10px', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>{inst.region}</td>
                      <td style={{ padding: '10px 10px', fontWeight: 700 }}>{fmtUSD(inst.mtdCost)}</td>
                      <td style={{ padding: '10px 10px' }}>
                        <span style={{ fontWeight: 700, color: utilColor, fontSize: '13px' }}>{inst.avg7dUtil}%</span>
                        {isIdle && <span style={{ fontSize: '10px', color: 'var(--red70)', display: 'block' }}>IDLE</span>}
                      </td>
                      <td style={{ padding: '10px 10px' }}><UtilMiniChart history={inst.history} /></td>
                      <td style={{ padding: '10px 10px' }}>
                        <Badge label={inst.workload} variant={inst.workload === 'training' ? 'info' : 'default'} size="xs" />
                      </td>
                      <td style={{ padding: '10px 10px' }}>
                        {inst.recommendation ? (
                          <span style={{ fontSize: '11px', color: 'var(--blue55)', fontWeight: 500 }}>
                            Save {fmtUSD(inst.recommendation.savings)} →
                          </span>
                        ) : (
                          <CheckCircle size={13} color="var(--green70)" />
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Detail panel */}
        {selectedInst ? (
          <Card style={{ padding: '20px' }}>
            <SectionHeader title="Instance Detail" />
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontFamily: 'monospace', fontSize: '14px', fontWeight: 700, marginBottom: 4 }}>{selectedInst.type}</div>
              <ProviderChip provider={selectedInst.provider} />
              <span style={{ marginLeft: 8, fontSize: '12px', color: 'var(--color-text-secondary)' }}>{selectedInst.region}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: 16 }}>
              {[
                { label: 'MTD Cost', value: fmtUSD(selectedInst.mtdCost) },
                { label: '7-day Avg Util', value: `${selectedInst.avg7dUtil}%` },
                { label: 'Workload', value: selectedInst.workload },
                { label: 'Status', value: selectedInst.avg7dUtil < 15 ? 'IDLE' : selectedInst.avg7dUtil < 35 ? 'Under-used' : 'Healthy' }
              ].map(s => (
                <div key={s.label} style={{ background: 'var(--gray05)', borderRadius: 'var(--radius-md)', padding: '10px' }}>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>{s.label}</div>
                  <div style={{ fontSize: '15px', fontWeight: 700 }}>{s.value}</div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>24-Hour Utilisation Heatmap</div>
              <UtilHeatmap history={selectedInst.history} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                {[['< 5%', '#FEE2E2'], ['5–30%', '#FED7AA'], ['30–60%', '#FEF3C7'], ['60–85%', '#D9F99D'], ['85%+', '#4ADE80']].map(([l, c]) => (
                  <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <div style={{ width: 10, height: 10, background: c, borderRadius: 2, border: '1px solid rgba(0,0,0,0.08)' }} />
                    <span style={{ fontSize: '9px', color: 'var(--color-text-secondary)' }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>

            {selectedInst.recommendation ? (
              <div style={{ padding: '14px', background: 'var(--green10)', borderRadius: 'var(--radius-md)', border: '1px solid var(--green20)' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--green90)', marginBottom: 6 }}>
                  💡 Recommendation: {selectedInst.recommendation.type === 'stop' ? 'Stop Instance' : `Rightsize → ${selectedInst.recommendation.target}`}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--green90)', lineHeight: 1.5, marginBottom: 10 }}>
                  {selectedInst.recommendation.reason}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button variant="primary" size="sm">Accept — Save {fmtUSD(selectedInst.recommendation.savings)}/mo</Button>
                  <Button variant="ghost" size="sm">Snooze 7d</Button>
                </div>
              </div>
            ) : (
              <div style={{ padding: '14px', background: 'var(--green10)', borderRadius: 'var(--radius-md)', border: '1px solid var(--green20)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle size={16} color="var(--green70)" />
                <span style={{ fontSize: '12.5px', color: 'var(--green90)', fontWeight: 500 }}>Instance is well-utilised. No action needed.</span>
              </div>
            )}
          </Card>
        ) : (
          <Card style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <SectionHeader title="Utilisation Summary" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {GPU_INSTANCES.map(inst => {
                const color = inst.avg7dUtil < 15 ? 'var(--red70)' : inst.avg7dUtil < 35 ? 'var(--gold70)' : 'var(--green70)'
                return (
                  <div key={inst.id} onClick={() => setSelected(inst.id)} style={{ cursor: 'pointer', padding: '10px', background: 'var(--gray05)', borderRadius: 'var(--radius-md)', border: '1px solid var(--gray15)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <div>
                        <span style={{ fontFamily: 'monospace', fontSize: '11px', fontWeight: 600 }}>{inst.type}</span>
                        <ProviderChip provider={inst.provider} />
                      </div>
                      <span style={{ fontWeight: 700, color, fontSize: '13px' }}>{inst.avg7dUtil}%</span>
                    </div>
                    <div style={{ height: 5, background: 'var(--gray15)', borderRadius: 'var(--radius-full)' }}>
                      <div style={{ width: `${inst.avg7dUtil}%`, height: '100%', background: color, borderRadius: 'var(--radius-full)', transition: 'width 0.3s' }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
