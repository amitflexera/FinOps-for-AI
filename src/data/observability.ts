// ─── Observability Tools domain mock data ───────────────────────────────────

export const OBS_SUMMARY = {
  totalMTD: 34_100,
  prior: 26_800,
  delta: 27.2,
  datadog: 24_600,
  dynatrace: 9_500,
  lastUpdated: '2026-04-24T07:45:00Z',
}

export const DATADOG_DATA = {
  totalMTD: 24_600,
  prior: 18_200,
  delta: 35.2,
  products: [
    { product: 'Log Management', cost: 18_400, pct: 74.8, delta: 44.2, icon: '📄' },
    { product: 'Infrastructure', cost: 2_800, pct: 11.4, delta: 8.0, icon: '🖥️' },
    { product: 'APM', cost: 1_600, pct: 6.5, delta: 12.0, icon: '🔍' },
    { product: 'Custom Metrics', cost: 1_200, pct: 4.9, delta: 22.0, icon: '📊' },
    { product: 'RUM', cost: 400, pct: 1.6, delta: 5.0, icon: '🌐' },
    { product: 'Synthetics', cost: 200, pct: 0.8, delta: 0, icon: '🤖' },
  ],
  serviceAttribution: [
    { service: 'recommendation-engine', team: 'ML Engineering', logs: 72_000, metrics: 1_200, traces: 800, total: 74_000, logLevel: 'DEBUG' as const },
    { service: 'chat-assistant', team: 'Platform Team', logs: 2_400, metrics: 800, traces: 600, total: 3_800, logLevel: 'INFO' as const },
    { service: 'search-ranking', team: 'Platform Team', logs: 1_800, metrics: 600, traces: 400, total: 2_800, logLevel: 'INFO' as const },
    { service: 'payment-service', team: 'Commerce', logs: 1_200, metrics: 1_800, traces: 300, total: 3_300, logLevel: 'INFO' as const },
    { service: 'embedding-service', team: 'Customer AI', logs: 800, metrics: 400, traces: 200, total: 1_400, logLevel: 'WARN' as const },
  ],
}

export const DYNATRACE_DATA = {
  totalMTD: 9_500,
  prior: 8_600,
  delta: 10.5,
  poolSize: 100_000,
  consumed: 72_400,
  remainingPct: 27.6,
  burnRateDaily: 3_017,
  projectedExhaustion: '2026-05-03',
  byCapability: [
    { capability: 'Full-Stack Monitoring', dps: 28_000, pct: 38.7 },
    { capability: 'Infrastructure Monitoring', dps: 18_600, pct: 25.7 },
    { capability: 'Application Security', dps: 12_400, pct: 17.1 },
    { capability: 'Log Management', dps: 8_200, pct: 11.3 },
    { capability: 'Real User Monitoring', dps: 5_200, pct: 7.2 },
  ],
  burnTrend: Array.from({ length: 24 }, (_, i) => ({
    date: `Apr ${i + 1}`,
    daily: 2_800 + Math.round(Math.sin(i / 5) * 200 + i * 10),
    cumulative: 2_800 * (i + 1) + Math.round(i * i * 5),
  })),
}

export const LOG_VOLUME_DATA = [
  { service: 'recommendation-engine', team: 'ML Engineering', dailyGB: 500, normalGB: 50, mtdCost: 72_000, logLevel: 'DEBUG' as const, alert: 'DEBUG logging detected since Mar 28', savings: 64_000 },
  { service: 'chat-assistant', team: 'Platform Team', dailyGB: 12, normalGB: 10, mtdCost: 2_400, logLevel: 'INFO' as const, alert: null, savings: 0 },
  { service: 'search-ranking', team: 'Platform Team', dailyGB: 8, normalGB: 8, mtdCost: 1_800, logLevel: 'INFO' as const, alert: null, savings: 0 },
  { service: 'payment-service', team: 'Commerce', dailyGB: 6, normalGB: 5, mtdCost: 1_200, logLevel: 'INFO' as const, alert: null, savings: 0 },
  { service: 'embedding-service', team: 'Customer AI', dailyGB: 3, normalGB: 3, mtdCost: 800, logLevel: 'WARN' as const, alert: null, savings: 0 },
]

export const METRIC_CARDINALITY_DATA = [
  { metric: 'checkout_funnel', tagKey: 'user_id', cardinality: 2_400_000, mtdCost: 18_000, alert: 'Unbounded dimension – user_id tag added Apr 15', type: 'unbounded' as const },
  { metric: 'api_latency_p99', tagKey: 'request_id', cardinality: 850_000, mtdCost: 6_200, alert: 'High cardinality – request_id should be removed', type: 'unbounded' as const },
  { metric: 'ml_inference_time', tagKey: 'model_version', cardinality: 340, mtdCost: 1_200, alert: null, type: 'normal' as const },
  { metric: 'gpu_utilization', tagKey: 'instance_id', cardinality: 48, mtdCost: 400, alert: null, type: 'normal' as const },
]

export const OBS_TREND = Array.from({ length: 24 }, (_, i) => ({
  date: `Apr ${i + 1}`,
  logs: 500 + (i > 18 ? 2000 : Math.round(i * 30)),
  metrics: 200 + Math.round(i * 8),
  traces: 100 + Math.round(i * 5),
  infra: 80 + Math.round(i * 3),
}))
