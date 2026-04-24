import React from 'react'
import { Breadcrumb } from '../App'
import { Card, SectionHeader, Badge, PageHeader } from '../components/ui'
import { MARKET_SIGNALS } from '../data/mock'
import { ExternalLink } from 'lucide-react'

const PRIORITY_MAP: Record<string, { variant: 'danger' | 'warning' | 'info'; label: string }> = {
  critical: { variant: 'danger',  label: '🔥 Critical Signal' },
  high:     { variant: 'warning', label: '▲ High Priority'    },
  medium:   { variant: 'info',    label: '● Watch'            },
}

const CAT_COLORS: Record<string, string> = {
  'Macro Trend':         'var(--red05)',
  'Emerging Discipline': 'var(--gold30)',
  'Tool Spotlight':      'var(--blue00)',
  'Value Bridge':        'var(--green10)',
  'Market Move':         'var(--purple10)',
  'Agentic AI':          'var(--blue10)',
}

export function MarketSignalsScreen() {
  return (
    <div className="fade-in">
      <Breadcrumb crumbs={[{ label: 'AI Spend Management', path: '/ai-costs' }, { label: 'Market Signals' }]} />

      <PageHeader
        title="FinOps for AI — Market Signals"
        description="Curated intelligence from FinOut community, market research, and competitor moves"
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {MARKET_SIGNALS.map(s => {
          const p = PRIORITY_MAP[s.priority] ?? PRIORITY_MAP.medium
          return (
            <Card key={s.id} style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ display: 'flex' }}>
                {/* Left accent */}
                <div style={{
                  width: 4, flexShrink: 0,
                  background: s.priority === 'critical' ? 'var(--red70)' : s.priority === 'high' ? 'var(--gold70)' : 'var(--blue45)'
                }} />
                <div style={{ padding: '18px 20px', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                        <span style={{
                          fontSize: '10px', fontWeight: 700, padding: '2px 7px',
                          borderRadius: 'var(--radius-full)', background: CAT_COLORS[s.category] ?? 'var(--gray10)',
                          color: 'var(--gray70)', border: '1px solid var(--gray20)'
                        }}>{s.category}</span>
                        <Badge label={p.label} variant={p.variant} size="xs" />
                      </div>
                      <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>{s.title}</h3>
                      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{s.body}</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Source: <strong>{s.source}</strong></span>
                    {s.url && (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '11px', color: 'var(--blue55)', textDecoration: 'none' }}>
                        <ExternalLink size={11} /> View source
                      </a>
                    )}
                    <div style={{ flex: 1 }} />
                    {s.tags.map(t => (
                      <span key={t} style={{ fontSize: '10px', padding: '2px 7px', background: 'var(--gray10)', color: 'var(--gray60)', borderRadius: 'var(--radius-full)', border: '1px solid var(--gray20)' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Implications for Flexera */}
      <Card style={{ padding: 20, marginTop: 24, background: 'var(--blue00)', border: '1.5px solid var(--blue20)' }}>
        <SectionHeader title="Flexera Implications" subtitle="How these signals shape the AI Spend Management roadmap" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { n: '1', text: 'Ship LLM API cost tracking (OpenAI, Anthropic, Azure OpenAI, Bedrock, Vertex) — table stakes by Q3 2025' },
            { n: '2', text: 'Build TokenOps: token-level allocation and chargeback — unique vs. Vantage/Ternary' },
            { n: '3', text: 'Approved Model Registry with policy enforcement — FinOps governance differentiator' },
            { n: '4', text: 'Inferwise-inspired shift-left integration: GitHub Actions cost estimation pre-merge' },
            { n: '5', text: 'AI Value Metrics bridge: cost-per-inference, cost-per-outcome alongside GPU utilisation' },
          ].map(i => (
            <div key={i.n} style={{ display: 'flex', gap: 10, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
              <span style={{ flexShrink: 0, fontWeight: 800, color: 'var(--blue60)', width: 18 }}>{i.n}.</span>
              <span>{i.text}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
