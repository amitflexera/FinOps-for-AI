import React, { useState } from 'react'
import { Breadcrumb } from '../App'
import { Card, SectionHeader, Badge, PageHeader } from '../components/ui'
import { COMPETITORS, CAPABILITY_MATRIX } from '../data/mock'
import { ExternalLink } from 'lucide-react'

const THREAT_STYLE: Record<string, { label: string; bg: string; color: string; border: string }> = {
  high:   { label: '🔴 High Threat',   bg: '#FFF0F3', color: 'var(--red90)',   border: 'var(--red20)' },
  medium: { label: '🟡 Medium Threat', bg: '#FFFBEB', color: 'var(--gold90)',  border: 'var(--gold50)' },
  low:    { label: '🟢 Monitor',       bg: 'var(--green10)', color: 'var(--green90)', border: 'var(--green20)' },
}

const CELL_STYLE: Record<string, React.CSSProperties> = {
  yes:     { color: 'var(--green90)', fontWeight: 700 },
  no:      { color: 'var(--gray30)' },
  partial: { color: 'var(--gold90)', fontWeight: 600 },
  preview: { color: 'var(--blue55)', fontWeight: 600 },
  gap:     { color: 'var(--red70)', fontWeight: 700 },
}

const CELL_LABEL: Record<string, string> = {
  yes: '✓', no: '✕', partial: '~', preview: '⌛', gap: '⚠ GAP'
}

export function CompetitorScreen() {
  const [activeTab, setActiveTab] = useState<'profiles' | 'matrix'>('profiles')

  return (
    <div className="fade-in">
      <Breadcrumb crumbs={[{ label: 'AI Spend Management', path: '/ai-costs' }, { label: 'Competitor Intelligence' }]} />

      <PageHeader
        title="FinOps for AI — Competitor Intelligence"
        description="Competitive landscape analysis and Flexera capability gap map"
      />

      {/* Tab toggle */}
      <div style={{ display: 'flex', gap: 2, background: 'var(--gray10)', borderRadius: 'var(--radius-md)', padding: 3, width: 'fit-content', marginBottom: 24 }}>
        {[['profiles', 'Competitor Profiles'], ['matrix', 'Capability Matrix']].map(([id, label]) => (
          <button key={id} onClick={() => setActiveTab(id as any)} style={{
            padding: '6px 14px', borderRadius: '5px', fontSize: 'var(--font-size-sm)', fontWeight: 500, border: 'none', cursor: 'pointer',
            background: activeTab === id ? 'var(--color-surface)' : 'transparent',
            color: activeTab === id ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
            boxShadow: activeTab === id ? 'var(--shadow-sm)' : 'none'
          }}>{label}</button>
        ))}
      </div>

      {activeTab === 'profiles' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {COMPETITORS.map(c => {
            const ts = THREAT_STYLE[c.threat]
            return (
              <Card key={c.id} style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ display: 'flex', gap: 0 }}>
                  {/* Threat accent */}
                  <div style={{ width: 4, flexShrink: 0, background: c.threat === 'high' ? 'var(--red70)' : c.threat === 'medium' ? 'var(--gold70)' : 'var(--green50)' }} />
                  <div style={{ padding: '20px', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
                      {/* Logo */}
                      <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: 'var(--gray10)', border: '1px solid var(--gray20)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>{c.logo}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 3 }}>
                          <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 800 }}>{c.name}</span>
                          <span style={{ fontSize: '10px', padding: '2px 7px', background: 'var(--gray10)', color: 'var(--gray60)', borderRadius: 'var(--radius-full)', border: '1px solid var(--gray20)' }}>{c.category}</span>
                          <span style={{ fontSize: '10.5px', fontWeight: 700, padding: '2px 7px', borderRadius: 'var(--radius-full)', background: ts.bg, color: ts.color, border: `1px solid ${ts.border}` }}>{ts.label}</span>
                        </div>
                        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{c.positioning}</p>
                      </div>
                      {c.url && (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '12px', color: 'var(--blue55)', textDecoration: 'none', flexShrink: 0 }}>
                          <ExternalLink size={12} /> Visit
                        </a>
                      )}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 7 }}>AI Features Shipped</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          {c.aiFeatures.map(f => (
                            <div key={f} style={{ display: 'flex', gap: 7, fontSize: '12.5px' }}>
                              <span style={{ color: 'var(--green70)', fontWeight: 700 }}>✓</span>
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 7 }}>Gaps vs Flexera</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          {c.gaps.map(g => (
                            <div key={g} style={{ display: 'flex', gap: 7, fontSize: '12.5px' }}>
                              <span style={{ color: 'var(--gray30)' }}>✕</span>
                              <span style={{ color: 'var(--color-text-secondary)' }}>{g}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {activeTab === 'matrix' && (
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)', background: 'var(--gray05)' }}>
            <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: 700, marginBottom: 2 }}>Capability Comparison Matrix</h3>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
              ⚠ GAP = Flexera does not yet have this. Differentiator ★ = unique Flexera advantage.
            </p>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  <th style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-secondary)', background: 'var(--gray05)', width: '32%' }}>Capability</th>
                  {['Vantage', 'Ternary', 'Apptio', 'Flexera'].map(n => (
                    <th key={n} style={{ padding: '10px 16px', textAlign: 'center', fontWeight: 700, fontSize: '12px', color: n === 'Flexera' ? 'var(--blue60)' : 'var(--color-text-primary)', background: n === 'Flexera' ? 'var(--blue00)' : 'var(--gray05)', borderLeft: '1px solid var(--color-border)' }}>{n}</th>
                  ))}
                  <th style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-secondary)', background: 'var(--gray05)', borderLeft: '1px solid var(--color-border)' }}>Opportunity</th>
                </tr>
              </thead>
              <tbody>
                {CAPABILITY_MATRIX.map((row, i) => {
                  const isDiff = row.opportunity.includes('★')
                  return (
                    <tr key={i} style={{ borderBottom: '1px solid var(--color-border)', background: isDiff ? 'var(--blue00)' : undefined }}>
                      <td style={{ padding: '10px 16px', fontWeight: isDiff ? 700 : 400 }}>{row.capability}</td>
                      {(['vantage', 'ternary', 'apptio'] as const).map(v => (
                        <td key={v} style={{ padding: '10px 16px', textAlign: 'center', borderLeft: '1px solid var(--color-border)', ...CELL_STYLE[row[v]] }}>{CELL_LABEL[row[v]]}</td>
                      ))}
                      <td style={{ padding: '10px 16px', textAlign: 'center', borderLeft: '1px solid var(--color-border)', background: row.flexera === 'gap' ? '#FFF8F8' : isDiff ? 'var(--blue10)' : 'var(--color-surface)', ...CELL_STYLE[row.flexera] }}>
                        {CELL_LABEL[row.flexera] ?? row.flexera}
                      </td>
                      <td style={{ padding: '10px 16px', borderLeft: '1px solid var(--color-border)', fontSize: '11.5px', color: isDiff ? 'var(--blue65)' : row.opportunity === 'Must-Have' ? 'var(--red70)' : 'var(--color-text-secondary)', fontWeight: isDiff || row.opportunity === 'Must-Have' ? 700 : 400 }}>{row.opportunity || '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div style={{ padding: '14px 20px', borderTop: '1px solid var(--color-border)', background: 'var(--gray05)', display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[['✓', 'var(--green90)', 'Available'], ['~', 'var(--gold90)', 'Partial'], ['⌛', 'var(--blue55)', 'Preview'], ['✕', 'var(--gray40)', 'Not available'], ['⚠ GAP', 'var(--red70)', 'Flexera gap — build priority']].map(([sym, color, label]) => (
              <div key={label as string} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontWeight: 700, color: color as string, fontSize: '12px' }}>{sym as string}</span>
                <span style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>{label as string}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
