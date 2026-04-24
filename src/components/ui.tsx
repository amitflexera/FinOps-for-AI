import React from 'react'
import { TrendingUp, TrendingDown, Minus, ChevronRight, ExternalLink, Sparkles } from 'lucide-react'

// ── KPI Card ──────────────────────────────────────────────────────────────────
interface KpiCardProps {
  title: string
  value: string
  delta?: number
  deltaLabel?: string
  subtitle?: string
  icon?: React.ReactNode
  iconBg?: string
  accent?: string
  action?: { label: string; onClick: () => void }
}

export function KpiCard({ title, value, delta, deltaLabel, subtitle, icon, iconBg, accent, action }: KpiCardProps) {
  const isPos = (delta ?? 0) > 0
  const isNeg = (delta ?? 0) < 0
  const DeltaIcon = isPos ? TrendingUp : isNeg ? TrendingDown : Minus
  const deltaColor = isNeg ? 'var(--color-success)' : isPos ? 'var(--color-danger)' : 'var(--color-text-secondary)'

  return (
    <div style={{
      background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
      padding: '20px', boxShadow: 'var(--shadow-sm)',
      border: accent ? `1.5px solid ${accent}` : '1px solid var(--color-border)',
      display: 'flex', flexDirection: 'column', gap: '8px',
      transition: 'box-shadow 0.15s',
    }}
      onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-md)')}
      onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-sm)')}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>{title}</span>
        {icon && (
          <div style={{
            width: 32, height: 32, borderRadius: 'var(--radius-md)',
            background: iconBg ?? 'var(--color-primary-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>{icon}</div>
        )}
      </div>
      <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--color-text-primary)', lineHeight: 1 }}>
        {value}
      </div>
      {(delta !== undefined || subtitle) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          {delta !== undefined && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: 'var(--font-size-xs)', fontWeight: 600, color: deltaColor }}>
              <DeltaIcon size={12} />
              {delta > 0 ? '+' : ''}{delta.toFixed(1)}%
            </span>
          )}
          {deltaLabel && <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{deltaLabel}</span>}
          {subtitle && !deltaLabel && <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{subtitle}</span>}
        </div>
      )}
      {action && (
        <button onClick={action.onClick} style={{
          marginTop: 4, fontSize: 'var(--font-size-xs)', fontWeight: 600,
          color: 'var(--color-primary)', background: 'none', padding: 0,
          textAlign: 'left', textDecoration: 'underline', cursor: 'pointer'
        }}>{action.label}</button>
      )}
    </div>
  )
}

// ── Badge ─────────────────────────────────────────────────────────────────────
type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'unapproved'
export function Badge({ label, variant = 'default', size = 'sm' }: { label: string; variant?: BadgeVariant; size?: 'xs' | 'sm' }) {
  const colors: Record<BadgeVariant, { bg: string; color: string; border: string }> = {
    default:    { bg: 'var(--gray10)',   color: 'var(--gray70)',  border: 'var(--gray20)' },
    success:    { bg: 'var(--green10)',  color: 'var(--green90)', border: 'var(--green20)' },
    warning:    { bg: 'var(--gold30)',   color: 'var(--gold90)',  border: 'var(--gold50)' },
    danger:     { bg: 'var(--red05)',    color: 'var(--red90)',   border: 'var(--red20)' },
    info:       { bg: 'var(--blue00)',   color: 'var(--blue65)',  border: 'var(--blue20)' },
    unapproved: { bg: 'var(--red05)',    color: 'var(--red70)',   border: 'var(--red20)' },
  }
  const c = colors[variant]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: size === 'xs' ? '1px 5px' : '2px 7px',
      fontSize: size === 'xs' ? '10px' : '11px',
      fontWeight: 600, borderRadius: 'var(--radius-full)',
      background: c.bg, color: c.color,
      border: `1px solid ${c.border}`, whiteSpace: 'nowrap'
    }}>{label}</span>
  )
}

// ── Provider chip ─────────────────────────────────────────────────────────────
export function ProviderChip({ provider }: { provider: string }) {
  const map: Record<string, { label: string; bg: string; color: string }> = {
    aws:       { label: 'AWS',        bg: 'var(--color-aws-bg)',       color: 'var(--color-aws)' },
    azure:     { label: 'Azure',      bg: 'var(--color-azure-bg)',     color: 'var(--color-azure)' },
    gcp:       { label: 'GCP',        bg: 'var(--color-gcp-bg)',       color: 'var(--color-gcp)' },
    openai:    { label: 'OpenAI',     bg: 'var(--color-openai-bg)',    color: 'var(--color-openai)' },
    anthropic: { label: 'Anthropic',  bg: 'var(--color-anthropic-bg)', color: 'var(--color-anthropic)' },
    vertex:    { label: 'Vertex AI',  bg: 'var(--color-vertex-bg)',    color: 'var(--color-vertex)' },
  }
  const p = map[provider] ?? { label: provider, bg: 'var(--gray10)', color: 'var(--gray70)' }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '1px 6px', fontSize: '10px', fontWeight: 700,
      borderRadius: 'var(--radius-full)',
      background: p.bg, color: p.color, letterSpacing: '0.02em'
    }}>{p.label}</span>
  )
}

// ── Approval status badge ─────────────────────────────────────────────────────
export function ApprovalBadge({ status }: { status: 'approved' | 'review' | 'unapproved' }) {
  const v: Record<string, BadgeVariant> = { approved: 'success', review: 'warning', unapproved: 'danger' }
  const l: Record<string, string> = { approved: '✓ Approved', review: '⚠ Under Review', unapproved: '✕ Unapproved' }
  return <Badge label={l[status]} variant={v[status]} />
}

// ── Section header ────────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
      <div>
        <h2 style={{ fontSize: 'var(--font-size-md)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: subtitle ? '2px' : 0 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

// ── Card wrapper ──────────────────────────────────────────────────────────────
export function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)',
      ...style
    }}>{children}</div>
  )
}

// ── Alert strip ───────────────────────────────────────────────────────────────
export function AlertStrip({ severity, message, onAction, actionLabel }: {
  severity: 'critical' | 'warning' | 'info'
  message: string
  onAction?: () => void
  actionLabel?: string
}) {
  const styles = {
    critical: { bg: '#FFF0F3', border: 'var(--red40)', icon: '🔴', color: 'var(--red90)' },
    warning:  { bg: '#FFFBEB', border: 'var(--gold50)', icon: '⚠️', color: 'var(--gold90)' },
    info:     { bg: 'var(--blue00)', border: 'var(--blue20)', icon: 'ℹ️', color: 'var(--blue65)' },
  }
  const s = styles[severity]
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      padding: '10px 14px', borderRadius: 'var(--radius-md)',
      background: s.bg, border: `1px solid ${s.border}`,
    }}>
      <span style={{ fontSize: '14px', flexShrink: 0 }}>{s.icon}</span>
      <span style={{ fontSize: 'var(--font-size-sm)', color: s.color, flex: 1 }}>{message}</span>
      {onAction && (
        <button onClick={onAction} style={{
          fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--blue60)',
          background: 'none', padding: '3px 8px', border: '1px solid var(--blue30)',
          borderRadius: 'var(--radius-md)', cursor: 'pointer', flexShrink: 0
        }}>{actionLabel ?? 'Investigate →'}</button>
      )}
    </div>
  )
}

// ── Tabs ──────────────────────────────────────────────────────────────────────
export function Tabs({ tabs, active, onChange }: {
  tabs: { id: string; label: string; badge?: string }[]
  active: string
  onChange: (id: string) => void
}) {
  return (
    <div style={{
      display: 'flex', gap: '2px',
      background: 'var(--color-surface-muted)', borderRadius: 'var(--radius-md)',
      padding: '3px', width: 'fit-content'
    }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '5px 12px', borderRadius: '5px', fontSize: 'var(--font-size-sm)', fontWeight: 500,
          background: active === t.id ? 'var(--color-surface)' : 'transparent',
          color: active === t.id ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
          boxShadow: active === t.id ? 'var(--shadow-sm)' : 'none',
          transition: 'all 0.12s', cursor: 'pointer', border: 'none'
        }}>
          {t.label}
          {t.badge && (
            <span style={{
              fontSize: '10px', fontWeight: 600,
              background: active === t.id ? 'var(--blue10)' : 'var(--gray20)',
              color: active === t.id ? 'var(--blue60)' : 'var(--gray60)',
              padding: '1px 5px', borderRadius: 'var(--radius-full)'
            }}>{t.badge}</span>
          )}
        </button>
      ))}
    </div>
  )
}

// ── Simple button ─────────────────────────────────────────────────────────────
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export function Button({ children, variant = 'secondary', onClick, disabled, size = 'md', icon }: {
  children: React.ReactNode; variant?: ButtonVariant; onClick?: () => void
  disabled?: boolean; size?: 'sm' | 'md'; icon?: React.ReactNode
}) {
  const styles: Record<ButtonVariant, React.CSSProperties> = {
    primary:   { background: 'var(--color-primary)',  color: '#fff',                    border: '1px solid var(--blue55)' },
    secondary: { background: 'var(--color-surface)',  color: 'var(--color-text-primary)', border: '1px solid var(--color-border)' },
    ghost:     { background: 'transparent',            color: 'var(--color-text-secondary)', border: 'none' },
    danger:    { background: 'var(--red05)',           color: 'var(--red90)',             border: '1px solid var(--red40)' },
  }
  return (
    <button onClick={onClick} disabled={disabled} style={{
      display: 'inline-flex', alignItems: 'center', gap: '6px',
      padding: size === 'sm' ? '5px 10px' : '7px 14px',
      fontSize: size === 'sm' ? 'var(--font-size-xs)' : 'var(--font-size-sm)',
      fontWeight: 500, borderRadius: 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1,
      transition: 'all 0.12s', ...styles[variant]
    }}>
      {icon && <span style={{ lineHeight: 0 }}>{icon}</span>}
      {children}
    </button>
  )
}

// ── Progress bar ─────────────────────────────────────────────────────────────
export function BudgetBar({ used, limit, showLabel = true }: { used: number; limit: number; showLabel?: boolean }) {
  const pct = Math.min((used / limit) * 100, 100)
  const color = pct >= 95 ? 'var(--red70)' : pct >= 80 ? 'var(--gold70)' : 'var(--color-primary)'
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <div style={{ height: '6px', background: 'var(--gray15)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 'var(--radius-full)', transition: 'width 0.3s' }} />
      </div>
      {showLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>${(used / 1000).toFixed(0)}K of ${(limit / 1000).toFixed(0)}K</span>
          <span style={{ fontSize: '10px', fontWeight: 600, color }}>{pct.toFixed(0)}%</span>
        </div>
      )}
    </div>
  )
}

// ── Delta cell ────────────────────────────────────────────────────────────────
export function DeltaCell({ value, invert = false }: { value: number; invert?: boolean }) {
  const isGood = invert ? value < 0 : value > 0
  const isBad  = invert ? value > 0 : value < 0
  const color  = isGood ? 'var(--color-danger)' : isBad ? 'var(--color-success)' : 'var(--color-text-secondary)'
  const Icon   = isGood ? TrendingUp : isBad ? TrendingDown : Minus
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontSize: 'var(--font-size-xs)', fontWeight: 600, color }}>
      <Icon size={11} />
      {value > 0 ? '+' : ''}{value.toFixed(1)}%
    </span>
  )
}

// ── Page title bar ────────────────────────────────────────────────────────────
export function PageHeader({ title, description, actions }: {
  title: string; description?: string; actions?: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px' }}>
      <div>
        <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', marginBottom: description ? '4px' : 0 }}>{title}</h1>
        {description && <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{description}</p>}
      </div>
      {actions && <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>{actions}</div>}
    </div>
  )
}

// ── Table ─────────────────────────────────────────────────────────────────────
interface ColDef<T> {
  key: string
  header: string
  width?: string | number
  render?: (row: T) => React.ReactNode
  align?: 'left' | 'right' | 'center'
}

export function DataTable<T extends Record<string, unknown>>({ columns, rows, onRowClick }: {
  columns: ColDef<T>[]
  rows: T[]
  onRowClick?: (row: T) => void
}) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
        <thead>
          <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
            {columns.map(c => (
              <th key={c.key} style={{
                padding: '8px 12px', textAlign: c.align ?? 'left',
                fontWeight: 600, fontSize: '11px', letterSpacing: '0.04em',
                textTransform: 'uppercase', color: 'var(--color-text-secondary)',
                background: 'var(--color-surface-muted)', whiteSpace: 'nowrap',
                width: c.width
              }}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}
              onClick={() => onRowClick?.(row)}
              style={{
                borderBottom: '1px solid var(--color-border)',
                cursor: onRowClick ? 'pointer' : 'default',
                transition: 'background 0.1s'
              }}
              onMouseEnter={e => { if (onRowClick) (e.currentTarget as HTMLTableRowElement).style.background = 'var(--gray05)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = '' }}
            >
              {columns.map(c => (
                <td key={c.key} style={{ padding: '10px 12px', textAlign: c.align ?? 'left', verticalAlign: 'middle' }}>
                  {c.render ? c.render(row) : String(row[c.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Domain badge ──────────────────────────────────────────────────────────────
const DOMAIN_COLORS: Record<string, { bg: string; color: string }> = {
  'Public Clouds': { bg: '#FFF7E6', color: '#B45309' },
  'AI Platforms': { bg: '#E8F8F3', color: '#047857' },
  'Data Clouds': { bg: '#FFF0EE', color: '#B91C1C' },
  'SaaS AI': { bg: '#E8F3FB', color: '#1D4ED8' },
  'Observability': { bg: '#F3EDFA', color: '#7C3AED' },
  'Cross-Domain': { bg: '#F0F0F0', color: '#374151' },
}

export function DomainBadge({ domain }: { domain: string }) {
  const c = DOMAIN_COLORS[domain] ?? { bg: 'var(--gray10)', color: 'var(--gray70)' }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: '2px 8px',
      fontSize: '10px', fontWeight: 600, borderRadius: 'var(--radius-full)',
      background: c.bg, color: c.color, whiteSpace: 'nowrap'
    }}>{domain}</span>
  )
}

// ── Gauge bar (for budgets, DPS, adoption) ────────────────────────────────────
export function GaugeBar({ value, max, label, showPct = true, thresholds }: {
  value: number; max: number; label?: string; showPct?: boolean
  thresholds?: { warn: number; danger: number }
}) {
  const pct = Math.min((value / max) * 100, 100)
  const w = thresholds?.warn ?? 80
  const d = thresholds?.danger ?? 95
  const color = pct >= d ? 'var(--red70)' : pct >= w ? 'var(--gold70)' : 'var(--color-primary)'
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>{label}</span>}
      <div style={{ height: '8px', background: 'var(--gray15)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 'var(--radius-full)', transition: 'width 0.4s ease' }} />
      </div>
      {showPct && (
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>{fmt$(value)} of {fmt$(max)}</span>
          <span style={{ fontSize: '10px', fontWeight: 600, color }}>{pct.toFixed(0)}%</span>
        </div>
      )}
    </div>
  )
}

// ── Cross-domain link ─────────────────────────────────────────────────────────
export function CrossDomainLink({ label, to, onClick }: { label: string; to?: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      fontSize: 'var(--font-size-xs)', fontWeight: 500,
      color: 'var(--blue55)', background: 'none', padding: 0,
      cursor: 'pointer', border: 'none',
    }}>
      {label} <ExternalLink size={11} />
    </button>
  )
}

// ── Recommendation card ───────────────────────────────────────────────────────
export function RecommendationCard({ rec, onAccept, onSnooze }: {
  rec: { type: string; resource: string; currentState: string; recommendedState: string; monthlySavings: number; confidence: string; reason: string; owner: string; domain: string }
  onAccept?: () => void
  onSnooze?: () => void
}) {
  const confColor = rec.confidence === 'high' ? 'var(--green70)' : rec.confidence === 'medium' ? 'var(--gold70)' : 'var(--gray60)'
  return (
    <Card style={{ padding: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '10px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>{rec.type}</span>
            <DomainBadge domain={rec.domain} />
          </div>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{rec.resource}</span>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, color: 'var(--green90)' }}>{fmt$(rec.monthlySavings)}</div>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>/month savings</span>
        </div>
      </div>
      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginBottom: '8px', lineHeight: 1.5 }}>
        <strong>Current:</strong> {rec.currentState}<br />
        <strong>Recommended:</strong> {rec.recommendedState}
      </div>
      <div style={{ fontSize: '11px', color: 'var(--gray60)', marginBottom: '12px' }}>{rec.reason}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '10px', color: confColor, fontWeight: 600 }}>Confidence: {rec.confidence}</span>
          <span style={{ fontSize: '10px', color: 'var(--gray50)' }}>Owner: {rec.owner}</span>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <Button size="sm" variant="ghost" onClick={onSnooze}>Snooze</Button>
          <Button size="sm" variant="primary" onClick={onAccept}>Accept</Button>
        </div>
      </div>
    </Card>
  )
}

// ── AI Insight badge ──────────────────────────────────────────────────────────
export function AIInsightBadge() {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '3px',
      padding: '1px 6px', fontSize: '10px', fontWeight: 600,
      borderRadius: 'var(--radius-full)',
      background: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)',
      color: '#4338CA',
    }}>
      <Sparkles size={10} /> AI Insight
    </span>
  )
}

// ── Empty state ───────────────────────────────────────────────────────────────
export function EmptyState({ title, message, cta, onAction }: { title: string; message: string; cta?: string; onAction?: () => void }) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 24px' }}>
      <div style={{ fontSize: '40px', marginBottom: '16px', opacity: 0.3 }}>📊</div>
      <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: 600, marginBottom: '8px' }}>{title}</h3>
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: '16px', maxWidth: 400, margin: '0 auto 16px' }}>{message}</p>
      {cta && <Button variant="primary" onClick={onAction}>{cta}</Button>}
    </div>
  )
}

// ── Helpers ────────────────────────────────────────────────────────────────────
export function fmt$(n: number): string {
  if (Math.abs(n) >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (Math.abs(n) >= 1_000) return `$${(n / 1_000).toFixed(1)}K`
  return `$${n.toFixed(0)}`
}

export function fmtNum(n: number): string {
  if (Math.abs(n) >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (Math.abs(n) >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toFixed(0)
}

export function fmtPct(n: number): string {
  return `${n >= 0 ? '+' : ''}${n.toFixed(1)}%`
}
