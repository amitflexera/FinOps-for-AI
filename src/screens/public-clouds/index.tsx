import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, Cell, BarChart, Bar } from 'recharts'
import { Cpu, Server } from 'lucide-react'
import { KpiCard, Card, SectionHeader, Badge, ProviderChip, PageHeader, Button, AlertStrip, fmt$, fmtPct } from '../../components/ui'
import { PUBLIC_CLOUDS_SUMMARY, GPU_INSTANCES, SAGEMAKER_DATA, BEDROCK_DATA, CLOUD_TREND } from '../../data/public-clouds'

export function PublicCloudsOverview() {
  const nav = useNavigate()
  const idle = GPU_INSTANCES.filter(g => g.avg7dUtil < 20)
  return (
    <div className="fade-in">
      <PageHeader title="Public Clouds — AI Workloads" description="GPU instances, managed AI services, and AI storage across AWS, Azure, GCP" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Total Cloud AI Spend" value={fmt$(PUBLIC_CLOUDS_SUMMARY.totalMTD)} delta={PUBLIC_CLOUDS_SUMMARY.delta} deltaLabel="vs. prior" accent="var(--color-aws)" />
        <KpiCard title="GPU Instances" value={fmt$(PUBLIC_CLOUDS_SUMMARY.gpuSpend)} subtitle={`${GPU_INSTANCES.length} instances`} action={{ label: 'View GPUs →', onClick: () => nav('/ai-costs/public-clouds/gpu') }} />
        <KpiCard title="Managed AI Services" value={fmt$(PUBLIC_CLOUDS_SUMMARY.managedAI)} subtitle="SageMaker + Bedrock + Azure ML" action={{ label: 'View SageMaker →', onClick: () => nav('/ai-costs/public-clouds/sagemaker') }} />
        <KpiCard title="AI Storage" value={fmt$(PUBLIC_CLOUDS_SUMMARY.aiStorage)} subtitle="S3/GCS/Blob for AI" />
      </div>

      {idle.length > 0 && (
        <AlertStrip severity="warning" message={`${idle.length} GPU instances below 20% utilisation — ${fmt$(idle.reduce((s, g) => s + (g.recommendation?.savings ?? 0), 0))}/mo waste`} onAction={() => nav('/ai-costs/public-clouds/gpu')} actionLabel="View idle GPUs →" />
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px', marginBottom: '20px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Cost Trend" subtitle="Daily by service category" />
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={CLOUD_TREND}>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: number) => fmt$(v)} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="gpu" name="GPU Instances" stroke="#FF9900" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="sagemaker" name="SageMaker" stroke="#0078D4" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="bedrock" name="Bedrock" stroke="#10A37F" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="storage" name="AI Storage" stroke="#697077" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="GPU Utilisation Snapshot" subtitle="7-day average by instance" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={GPU_INSTANCES.map(g => ({ name: g.type.split(' ')[0], util: g.avg7dUtil, cost: g.mtdCost }))}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={(v: number, n: string) => n === 'util' ? `${v}%` : fmt$(v)} />
              <Bar dataKey="util" name="Utilisation" radius={[4, 4, 0, 0]}>
                {GPU_INSTANCES.map((g, i) => (
                  <Cell key={i} fill={g.avg7dUtil < 20 ? '#EF4444' : g.avg7dUtil < 50 ? '#F59E0B' : '#22C55E'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Top GPU Instances Table */}
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="GPU Instances" action={<Button size="sm" onClick={() => nav('/ai-costs/public-clouds/gpu')}>View All →</Button>} />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
            <thead>
              <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                {['Instance', 'Type', 'Provider', 'Region', 'Util %', 'MTD Cost', 'Workload', 'Recommendation'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: h === 'MTD Cost' || h === 'Util %' ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GPU_INSTANCES.map(g => (
                <tr key={g.id} style={{ borderBottom: '1px solid var(--color-border)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--gray05)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '')}>
                  <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '12px' }}>{g.id}</td>
                  <td style={{ padding: '10px 12px', fontWeight: 500 }}>{g.type}</td>
                  <td style={{ padding: '10px 12px' }}><ProviderChip provider={g.provider} /></td>
                  <td style={{ padding: '10px 12px', color: 'var(--gray60)' }}>{g.region}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                    <span style={{ fontWeight: 600, color: g.avg7dUtil < 20 ? 'var(--red70)' : g.avg7dUtil < 50 ? 'var(--gold70)' : 'var(--green70)' }}>{g.avg7dUtil}%</span>
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(g.mtdCost)}</td>
                  <td style={{ padding: '10px 12px' }}><Badge label={g.workload} /></td>
                  <td style={{ padding: '10px 12px' }}>
                    {g.recommendation ? (
                      <Badge label={`${g.recommendation.type} — save ${fmt$(g.recommendation.savings)}/mo`} variant={g.recommendation.confidence === 'high' ? 'success' : 'warning'} />
                    ) : (
                      <span style={{ color: 'var(--gray40)', fontSize: '12px' }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export function GPUInstancesScreen() {
  return <PublicCloudsOverview />
}

export function SageMakerScreen() {
  const nav = useNavigate()
  return (
    <div className="fade-in">
      <PageHeader title="AWS SageMaker" description="Training jobs, inference endpoints, notebooks" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="SageMaker MTD" value={fmt$(SAGEMAKER_DATA.totalMTD)} delta={SAGEMAKER_DATA.delta} deltaLabel="vs. prior" accent="var(--color-aws)" />
        {SAGEMAKER_DATA.breakdown.map(b => (
          <KpiCard key={b.category} title={b.category} value={fmt$(b.cost)} subtitle={'jobs' in b ? `${(b as any).jobs} jobs` : 'endpoints' in b ? `${(b as any).endpoints} endpoints` : `${(b as any).instances} instances`} />
        ))}
      </div>
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Top Training Jobs" subtitle="Highest cost jobs this month" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
              {['Job Name', 'Cost', 'Duration', 'Instance', 'Team'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: h === 'Cost' ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SAGEMAKER_DATA.topJobs.map(j => (
              <tr key={j.name} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '12px' }}>{j.name}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(j.cost)}</td>
                <td style={{ padding: '10px 12px', color: 'var(--gray60)' }}>{j.duration}</td>
                <td style={{ padding: '10px 12px' }}>{j.instance}</td>
                <td style={{ padding: '10px 12px' }}><Badge label={j.team} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function BedrockScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="AWS Bedrock" description="Model invocations, token usage, provisioned throughput" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Bedrock MTD" value={fmt$(BEDROCK_DATA.totalMTD)} delta={BEDROCK_DATA.delta} deltaLabel="vs. prior" accent="var(--color-aws)" />
        {BEDROCK_DATA.models.map(m => (
          <KpiCard key={m.model} title={m.model} value={fmt$(m.cost)} subtitle={`${(m.invocations / 1_000_000).toFixed(1)}M invocations`} />
        ))}
      </div>
      <Card style={{ padding: '20px' }}>
        <SectionHeader title="Provisioned Throughput" />
        <div style={{ padding: '20px', textAlign: 'center', color: 'var(--gray50)' }}>
          {BEDROCK_DATA.provisionedThroughput.enabled ? 'Provisioned throughput active' : 'No provisioned throughput configured — all usage is on-demand.'}
        </div>
      </Card>
    </div>
  )
}
