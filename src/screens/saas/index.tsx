import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts'
import { KpiCard, Card, SectionHeader, Badge, PageHeader, Button, Tabs, GaugeBar, AlertStrip, DomainBadge, fmt$, fmtNum } from '../../components/ui'
import { SAAS_SUMMARY, SAAS_VENDORS, SHADOW_AI_ALERTS, type SaaSVendor } from '../../data/saas'

export function SaaSOverview() {
  const nav = useNavigate()
  return (
    <div className="fade-in">
      <PageHeader title="SaaS AI Tools" description="License costs, adoption tracking, shadow AI detection" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Total SaaS AI Spend" value={fmt$(SAAS_SUMMARY.totalMTD)} delta={SAAS_SUMMARY.delta} deltaLabel="vs. prior" accent="var(--color-m365)" />
        <KpiCard title="Licensed Seats" value={SAAS_SUMMARY.totalLicensed.toLocaleString()} subtitle={`${SAAS_SUMMARY.totalActive.toLocaleString()} active`} />
        <KpiCard title="Overall Adoption" value={`${SAAS_SUMMARY.overallAdoption}%`} subtitle="Active / Licensed" />
        <KpiCard title="Shadow AI Alerts" value={String(SAAS_SUMMARY.shadowAlertCount)} subtitle="Unbudgeted activations" accent="var(--red40)" action={{ label: 'View alerts →', onClick: () => nav('/ai-costs/saas/shadow') }} />
      </div>

      {SHADOW_AI_ALERTS.filter(a => a.status === 'new').length > 0 && (
        <AlertStrip severity="warning" message={`${SHADOW_AI_ALERTS.filter(a => a.status === 'new').length} new shadow AI activations detected — ${fmt$(SHADOW_AI_ALERTS.filter(a => a.status === 'new').reduce((s, a) => s + a.estMonthlyCost, 0))}/mo unbudgeted`} onAction={() => nav('/ai-costs/saas/shadow')} actionLabel="Review →" />
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px', marginBottom: '20px' }}>
        {/* Adoption Chart */}
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Adoption by Vendor" subtitle="Active vs. Licensed seats" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={SAAS_VENDORS.map(v => ({ name: v.product, active: v.activeUsers30d, inactive: v.licensedSeats - v.activeUsers30d }))} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip formatter={(v: number) => v.toLocaleString()} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="active" name="Active" stackId="a" fill="var(--green50)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="inactive" name="Inactive" stackId="a" fill="var(--gray20)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Reclamation Opportunity */}
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Reclamation Opportunity" subtitle="Annual savings from inactive seats" action={<Button size="sm" onClick={() => nav('/ai-costs/saas/adoption')}>View adoption →</Button>} />
          {SAAS_VENDORS.map(v => (
            <div key={v.id} style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>{v.product}</span>
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--green90)' }}>{fmt$(v.reclamationAnnual)}/yr</span>
              </div>
              <GaugeBar value={v.activeUsers30d} max={v.licensedSeats} showPct={false} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--gray60)', marginTop: '2px' }}>
                <span>{v.inactiveSeats60d} seats inactive 60+ days</span>
                <span>{v.adoptionPct}% adoption</span>
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Vendor Cards */}
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Vendor Summary" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Vendor', 'Monthly Cost', 'Licensed', 'Active', 'Adoption', 'Inactive 60d+', 'Renewal', ''].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: ['Monthly Cost', 'Licensed', 'Active', 'Adoption', 'Inactive 60d+'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SAAS_VENDORS.map(v => (
              <tr key={v.id} style={{ borderBottom: '1px solid var(--color-border)', cursor: 'pointer' }}
                onClick={() => nav(`/ai-costs/saas/${v.id}`)}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--gray05)')}
                onMouseLeave={e => (e.currentTarget.style.background = '')}>
                <td style={{ padding: '10px 12px', fontWeight: 500 }}>{v.product}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(v.totalMonthlyCost)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right' }}>{v.licensedSeats.toLocaleString()}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right' }}>{v.activeUsers30d.toLocaleString()}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                  <span style={{ fontWeight: 600, color: v.adoptionPct < 50 ? 'var(--red70)' : v.adoptionPct < 70 ? 'var(--gold70)' : 'var(--green70)' }}>{v.adoptionPct}%</span>
                </td>
                <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--red70)', fontWeight: 600 }}>{v.inactiveSeats60d}</td>
                <td style={{ padding: '10px 12px', fontSize: '12px', color: 'var(--gray60)' }}>{v.renewalDate}</td>
                <td style={{ padding: '10px 12px', color: 'var(--blue55)', fontSize: '12px' }}>Detail →</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function SaaSVendorDetail({ vendorId }: { vendorId: string }) {
  const vendor = SAAS_VENDORS.find(v => v.id === vendorId) ?? SAAS_VENDORS[0]
  const [tab, setTab] = useState('departments')

  return (
    <div className="fade-in">
      <PageHeader title={vendor.name} description={`$${vendor.monthlyCostPerSeat}/seat/month · ${vendor.licensedSeats} seats · Renewal: ${vendor.renewalDate}`} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Monthly Cost" value={fmt$(vendor.totalMonthlyCost)} />
        <KpiCard title="Licensed Seats" value={vendor.licensedSeats.toLocaleString()} />
        <KpiCard title="Active Users (30d)" value={vendor.activeUsers30d.toLocaleString()} />
        <KpiCard title="Adoption Rate" value={`${vendor.adoptionPct}%`} />
        <KpiCard title="Reclamation Opportunity" value={fmt$(vendor.reclamationAnnual)} subtitle="Annual savings" />
      </div>

      <Tabs tabs={[
        { id: 'departments', label: 'Department Breakdown' },
        ...(vendor.features ? [{ id: 'features', label: 'Features' }] : []),
      ]} active={tab} onChange={setTab} />

      <div style={{ marginTop: '16px' }}>
        {tab === 'departments' && (
          <Card style={{ padding: '20px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  {['Department', 'Licensed', 'Active', 'Adoption', 'Cost/Active User'].map(h => (
                    <th key={h} style={{ padding: '8px 12px', textAlign: ['Licensed', 'Active', 'Adoption', 'Cost/Active User'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {vendor.departments.map(d => (
                  <tr key={d.dept} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 500 }}>{d.dept}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>{d.licensed}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>{d.active}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                      <span style={{ fontWeight: 600, color: d.adoptionPct < 30 ? 'var(--red70)' : d.adoptionPct < 60 ? 'var(--gold70)' : 'var(--green70)' }}>{d.adoptionPct}%</span>
                    </td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'monospace' }}>
                      ${d.active > 0 ? ((d.licensed * vendor.monthlyCostPerSeat) / d.active).toFixed(0) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {tab === 'features' && vendor.features && (
          <Card style={{ padding: '20px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                  {['Feature', 'Active Users', 'Monthly Interactions'].map(h => (
                    <th key={h} style={{ padding: '8px 12px', textAlign: h !== 'Feature' ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {vendor.features.map(f => (
                  <tr key={f.feature} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 500 }}>{f.feature}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>{f.activeUsers.toLocaleString()}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>{f.interactions.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </div>
  )
}

export function AdoptionScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="License vs. Usage Gap" description="Per-vendor adoption analysis and reclamation candidates" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '20px' }}>
        {SAAS_VENDORS.map(v => (
          <Card key={v.id} style={{ padding: '20px' }}>
            <SectionHeader title={v.product} subtitle={`${fmt$(v.totalMonthlyCost)}/month`} />
            <GaugeBar value={v.activeUsers30d} max={v.licensedSeats} label="Active / Licensed" thresholds={{ warn: 50, danger: 30 }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px', fontSize: '12px' }}>
              <div><span style={{ color: 'var(--gray60)' }}>Inactive 60d+:</span> <strong style={{ color: 'var(--red70)' }}>{v.inactiveSeats60d}</strong></div>
              <div><span style={{ color: 'var(--gray60)' }}>Reclaim savings:</span> <strong style={{ color: 'var(--green70)' }}>{fmt$(v.reclamationAnnual)}/yr</strong></div>
            </div>
            <Button size="sm" variant="secondary" onClick={() => {}}>
              Reclaim {v.inactiveSeats60d} seats
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function ShadowAIScreen() {
  const [alerts, setAlerts] = useState(SHADOW_AI_ALERTS)
  return (
    <div className="fade-in">
      <PageHeader title="Shadow AI Alerts" description="Detected unsanctioned AI tool activations" />

      <Card style={{ padding: '20px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Vendor', 'Feature', 'Activated By', 'Date', 'Est. Monthly Cost', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: h === 'Est. Monthly Cost' ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {alerts.map(a => (
              <tr key={a.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '10px 12px', fontWeight: 500 }}>{a.vendor}</td>
                <td style={{ padding: '10px 12px' }}>{a.feature}</td>
                <td style={{ padding: '10px 12px', color: 'var(--gray60)' }}>{a.activatedBy}</td>
                <td style={{ padding: '10px 12px', color: 'var(--gray60)' }}>{a.date}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace', color: 'var(--red70)' }}>{fmt$(a.estMonthlyCost)}</td>
                <td style={{ padding: '10px 12px' }}>
                  <Badge label={a.status} variant={a.status === 'new' ? 'danger' : a.status === 'reviewed' ? 'warning' : 'success'} />
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <Button size="sm" variant="secondary" onClick={() => setAlerts(p => p.map(x => x.id === a.id ? { ...x, status: 'reviewed' as const } : x))}>Approve</Button>
                    <Button size="sm" variant="ghost" onClick={() => {}}>Flag</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
