import React, { useState } from 'react'
import { KpiCard, Card, PageHeader, RecommendationCard, fmt$ } from '../../components/ui'
import { RECOMMENDATIONS } from '../../data/budgets'

const DOMAIN_FILTERS = ['all', 'Observability', 'AI Platforms', 'SaaS AI', 'Public Clouds', 'Data Clouds'] as const

export function UnifiedRecommendations() {
  const [filter, setFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'savings' | 'confidence'>('savings')

  const recs = RECOMMENDATIONS
    .filter(r => filter === 'all' || r.domain === filter)
    .sort((a, b) => sortBy === 'savings' ? b.monthlySavings - a.monthlySavings : a.confidence.localeCompare(b.confidence))

  const totalSavings = recs.reduce((s, r) => s + r.monthlySavings, 0)
  const byDomain = DOMAIN_FILTERS.slice(1).map(d => ({
    domain: d,
    count: RECOMMENDATIONS.filter(r => r.domain === d).length,
    savings: RECOMMENDATIONS.filter(r => r.domain === d).reduce((s, r) => s + r.monthlySavings, 0),
  })).filter(d => d.count > 0)

  return (
    <div className="fade-in">
      <PageHeader title="Recommendations" description="AI-powered optimisation opportunities across all domains" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Monthly Savings" value={fmt$(totalSavings)} subtitle={`${recs.length} recommendations`} accent="var(--green50)" />
        {byDomain.map(d => (
          <KpiCard key={d.domain} title={d.domain} value={fmt$(d.savings)} subtitle={`${d.count} recommendations`} />
        ))}
      </div>

      {/* Filters */}
      <Card style={{ padding: '16px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gray60)', textTransform: 'uppercase' }}>Domain:</span>
        {DOMAIN_FILTERS.map(d => (
          <button key={d} onClick={() => setFilter(d)} style={{
            padding: '4px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)',
            background: filter === d ? 'var(--blue60)' : 'white', color: filter === d ? 'white' : 'var(--gray90)',
            fontSize: '12px', cursor: 'pointer', fontWeight: 500
          }}>
            {d === 'all' ? 'All Domains' : d}
          </button>
        ))}
        <div style={{ marginLeft: 'auto' }} />
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gray60)', textTransform: 'uppercase' }}>Sort:</span>
        <button onClick={() => setSortBy('savings')} style={{
          padding: '4px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)',
          background: sortBy === 'savings' ? 'var(--blue60)' : 'white', color: sortBy === 'savings' ? 'white' : 'var(--gray90)',
          fontSize: '12px', cursor: 'pointer', fontWeight: 500
        }}>By Savings</button>
        <button onClick={() => setSortBy('confidence')} style={{
          padding: '4px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)',
          background: sortBy === 'confidence' ? 'var(--blue60)' : 'white', color: sortBy === 'confidence' ? 'white' : 'var(--gray90)',
          fontSize: '12px', cursor: 'pointer', fontWeight: 500
        }}>By Confidence</button>
      </Card>

      {/* Recommendation Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '16px' }}>
        {recs.map(r => (
          <RecommendationCard key={r.id} rec={r} />
        ))}
      </div>
    </div>
  )
}
