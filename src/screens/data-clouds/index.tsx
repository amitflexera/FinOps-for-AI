import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, Cell } from 'recharts'
import { KpiCard, Card, SectionHeader, Badge, PageHeader, Button, GaugeBar, fmt$, fmtNum } from '../../components/ui'
import { DATA_CLOUDS_SUMMARY, DATABRICKS_WORKSPACES, SNOWFLAKE_DATA, BIGQUERY_ML_DATA, DATA_CLOUDS_TREND } from '../../data/data-clouds'

export function DataCloudsOverview() {
  const nav = useNavigate()
  return (
    <div className="fade-in">
      <PageHeader title="Data Clouds — AI Workloads" description="Databricks, Snowflake, BigQuery ML spend" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Total Data Cloud Spend" value={fmt$(DATA_CLOUDS_SUMMARY.totalMTD)} delta={DATA_CLOUDS_SUMMARY.delta} deltaLabel="vs. prior" accent="var(--color-databricks)" />
        <KpiCard title="Databricks" value={fmt$(DATA_CLOUDS_SUMMARY.databricks)} action={{ label: 'View detail →', onClick: () => nav('/ai-costs/data-clouds/databricks') }} />
        <KpiCard title="Snowflake" value={fmt$(DATA_CLOUDS_SUMMARY.snowflake)} action={{ label: 'View detail →', onClick: () => nav('/ai-costs/data-clouds/snowflake') }} />
        <KpiCard title="BigQuery ML" value={fmt$(DATA_CLOUDS_SUMMARY.bigqueryML)} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Cost Trend" subtitle="Daily by platform" />
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={DATA_CLOUDS_TREND}>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip formatter={(v: number) => fmt$(v)} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="databricks" name="Databricks" stroke="#FF3621" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="snowflake" name="Snowflake" stroke="#29B5E8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="bigqueryML" name="BigQuery ML" stroke="#669DF6" strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Commitment Utilisation" subtitle="Databricks committed use analysis" />
          {DATABRICKS_WORKSPACES.filter(w => w.commitment).map(w => (
            <div key={w.id} style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, marginBottom: '6px' }}>{w.name}</div>
              <GaugeBar value={w.commitment!.used} max={w.commitment!.committed} label={`${w.commitment!.used} / ${w.commitment!.committed} DBU`} thresholds={{ warn: 50, danger: 30 }} />
              <div style={{ fontSize: '11px', color: 'var(--red70)', marginTop: '4px' }}>
                Waste: {w.commitment!.wasteDbu} DBU ({fmt$(w.commitment!.wasteCost)})
              </div>
            </div>
          ))}
          {DATABRICKS_WORKSPACES.every(w => !w.commitment) && <div style={{ color: 'var(--gray50)', padding: '20px', textAlign: 'center' }}>No commitment contracts</div>}
        </Card>
      </div>
    </div>
  )
}

export function DatabricksScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="Databricks" description="DBU consumption by workspace and cluster" />

      {DATABRICKS_WORKSPACES.map(ws => (
        <Card key={ws.id} style={{ padding: '20px', marginBottom: '16px' }}>
          <SectionHeader title={ws.name} subtitle={`${fmt$(ws.mtdCost)} MTD · ${fmtNum(ws.dbuConsumed)} DBU`} />
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
            <thead>
              <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                {['Cluster', 'Type', 'MTD Cost', 'DBU', 'Avg Util', 'Auto-Term', 'Idle %', 'Action'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: ['MTD Cost', 'DBU', 'Avg Util', 'Idle %'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ws.clusters.map(c => (
                <tr key={c.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 500 }}>{c.name}</td>
                  <td style={{ padding: '10px 12px' }}><Badge label={c.type} /></td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(c.mtdCost)}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>{fmtNum(c.dbu)}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                    <span style={{ fontWeight: 600, color: c.avgUtil < 30 ? 'var(--red70)' : c.avgUtil < 60 ? 'var(--gold70)' : 'var(--green70)' }}>{c.avgUtil}%</span>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    {c.autoTerminate ? <Badge label={`${c.autoTermMin}min`} variant="success" /> : <Badge label="Off" variant="danger" />}
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                    <span style={{ color: c.idlePct > 50 ? 'var(--red70)' : 'var(--gray60)', fontWeight: 600 }}>{c.idlePct}%</span>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    {c.idlePct > 50 && !c.autoTerminate && <Button size="sm" variant="secondary">Enable auto-term</Button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ))}
    </div>
  )
}

export function SnowflakeScreen() {
  return (
    <div className="fade-in">
      <PageHeader title="Snowflake" description="Credit consumption, Cortex AI, warehouse analysis" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <KpiCard title="Snowflake MTD" value={fmt$(SNOWFLAKE_DATA.totalMTD)} delta={SNOWFLAKE_DATA.delta} deltaLabel="vs. prior" accent="var(--color-snowflake)" />
        <KpiCard title="Cortex AI" value={fmt$(SNOWFLAKE_DATA.cortexAI.totalCost)} subtitle={`${SNOWFLAKE_DATA.cortexAI.functions.reduce((s, f) => s + f.calls, 0).toLocaleString()} function calls`} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Warehouses" />
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
            <thead>
              <tr style={{ borderBottom: '1.5px solid var(--color-border)' }}>
                {['Warehouse', 'Credits', 'Cost', 'Auto-Suspend', 'Avg Util'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: ['Credits', 'Cost', 'Avg Util'].includes(h) ? 'right' : 'left', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', background: 'var(--color-surface-muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SNOWFLAKE_DATA.warehouses.map(w => (
                <tr key={w.name} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '12px' }}>{w.name}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>{w.credits}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(w.cost)}</td>
                  <td style={{ padding: '10px 12px' }}>
                    {w.autoSuspend ? <Badge label={`${w.suspendSec}s`} variant="success" /> : <Badge label="Off" variant="danger" />}
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                    <span style={{ fontWeight: 600, color: w.avgUtil < 40 ? 'var(--gold70)' : 'var(--green70)' }}>{w.avgUtil}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card style={{ padding: '20px' }}>
          <SectionHeader title="Cortex AI Functions" subtitle="Cost vs. external LLM comparison" />
          {SNOWFLAKE_DATA.cortexAI.functions.map(f => (
            <div key={f.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--gray15)' }}>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>{f.name}</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 600, fontFamily: 'monospace' }}>{fmt$(f.cost)}</span>
                <span style={{ fontSize: '11px', color: 'var(--gray50)', marginLeft: '8px' }}>{fmtNum(f.calls)} calls</span>
              </div>
            </div>
          ))}
          <div style={{ marginTop: '12px', padding: '10px', background: 'var(--gold30)', borderRadius: 'var(--radius-md)', fontSize: '12px', color: 'var(--gold90)' }}>
            ⚠️ {SNOWFLAKE_DATA.cortexAI.vsExternalLLM.label}
          </div>
        </Card>
      </div>
    </div>
  )
}
