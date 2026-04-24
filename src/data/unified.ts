// ─── Unified cross-domain mock data ─────────────────────────────────────────
export interface DomainSummary {
  domain: string
  key: string
  mtd: number
  prior: number
  delta: number
  topDriver: string
  route: string
  color: string
}

export const DOMAIN_SUMMARIES: DomainSummary[] = [
  { domain: 'Public Clouds', key: 'publicClouds', mtd: 98_200, prior: 86_100, delta: 14.1, topDriver: 'GPU Instances', route: '/ai-costs/public-clouds', color: 'var(--color-aws)' },
  { domain: 'AI Platforms', key: 'platforms', mtd: 80_450, prior: 62_300, delta: 29.1, topDriver: 'Azure OpenAI', route: '/ai-costs/platforms', color: 'var(--color-openai)' },
  { domain: 'SaaS AI', key: 'saas', mtd: 52_400, prior: 49_200, delta: 6.5, topDriver: 'M365 Copilot', route: '/ai-costs/saas', color: 'var(--color-m365)' },
  { domain: 'Observability', key: 'observability', mtd: 34_100, prior: 26_800, delta: 27.2, topDriver: 'Datadog Log Mgmt', route: '/ai-costs/observability', color: 'var(--color-datadog)' },
  { domain: 'Data Clouds', key: 'dataClouds', mtd: 19_580, prior: 18_100, delta: 8.2, topDriver: 'Databricks', route: '/ai-costs/data-clouds', color: 'var(--color-databricks)' },
]

export const UNIFIED_TOTAL = {
  mtd: 284_730,
  prior: 242_500,
  delta: 17.4,
  lastUpdated: '2026-04-24T08:30:00Z',
}

export const UNIFIED_TREND = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2026, 3, i + 1)
  const base = i + 1
  return {
    date: `Apr ${base}`,
    publicClouds: 2800 + Math.round(Math.sin(base / 4) * 400 + base * 50),
    platforms: 1800 + Math.round(Math.sin(base / 3) * 300 + base * 60),
    saas: 1700 + Math.round(base * 8),
    observability: 800 + Math.round(base * 20 + (base > 20 ? 600 : 0)),
    dataClouds: 500 + Math.round(base * 12),
  }
})

export const TOP_COST_DRIVERS_UNIFIED = [
  { name: 'Azure OpenAI Service', domain: 'AI Platforms', domainKey: 'platforms', mtd: 45_230, delta: 32.3, route: '/ai-costs/platforms/azure-openai' },
  { name: 'AWS GPU (EC2 P-series)', domain: 'Public Clouds', domainKey: 'publicClouds', mtd: 38_100, delta: 18.0, route: '/ai-costs/public-clouds/gpu' },
  { name: 'Microsoft 365 Copilot', domain: 'SaaS AI', domainKey: 'saas', mtd: 30_000, delta: 0, route: '/ai-costs/saas/m365-copilot' },
  { name: 'OpenAI API', domain: 'AI Platforms', domainKey: 'platforms', mtd: 22_450, delta: -4.9, route: '/ai-costs/platforms/openai' },
  { name: 'Datadog Log Management', domain: 'Observability', domainKey: 'observability', mtd: 18_400, delta: 44.2, route: '/ai-costs/observability/datadog' },
  { name: 'GCP Vertex AI', domain: 'Public Clouds', domainKey: 'publicClouds', mtd: 18_800, delta: 24.0, route: '/ai-costs/public-clouds/vertex-ai' },
  { name: 'AWS SageMaker', domain: 'Public Clouds', domainKey: 'publicClouds', mtd: 17_600, delta: 11.0, route: '/ai-costs/public-clouds/sagemaker' },
  { name: 'Anthropic API', domain: 'AI Platforms', domainKey: 'platforms', mtd: 12_900, delta: 43.9, route: '/ai-costs/platforms/anthropic' },
  { name: 'Databricks', domain: 'Data Clouds', domainKey: 'dataClouds', mtd: 12_400, delta: 8.0, route: '/ai-costs/data-clouds/databricks' },
  { name: 'GitHub Copilot', domain: 'SaaS AI', domainKey: 'saas', mtd: 11_400, delta: 5.0, route: '/ai-costs/saas/github-copilot' },
]

export const UNIFIED_ANOMALIES = [
  { id: 'a1', severity: 'critical' as const, domain: 'AI Platforms', message: 'Azure OpenAI spend $8,200 above forecast – 3 consecutive days', route: '/ai-costs/platforms/azure-openai' },
  { id: 'a2', severity: 'critical' as const, domain: 'Observability', message: 'Datadog Log Mgmt +$8K vs. 7-day baseline – DEBUG logging in production', route: '/ai-costs/observability/logs' },
  { id: 'a3', severity: 'warning' as const, domain: 'Public Clouds', message: '3 GPU instances below 10% utilisation – $8,400/mo waste', route: '/ai-costs/public-clouds/gpu' },
  { id: 'a4', severity: 'warning' as const, domain: 'SaaS AI', message: 'Shadow AI: Atlassian Rovo activated for 3 workspaces – $432/mo unbudgeted', route: '/ai-costs/saas/shadow' },
  { id: 'a5', severity: 'info' as const, domain: 'AI Platforms', message: 'Gemini 1.5 Pro detected in 2 teams (unapproved model)', route: '/ai-costs/platforms' },
]

export const COST_CHAINS = [
  {
    id: 'chain-1',
    service: 'chat-assistant',
    total: 23_700,
    segments: [
      { domain: 'AI Platforms', cost: 18_200, label: 'OpenAI GPT-4o' },
      { domain: 'Public Clouds', cost: 3_400, label: 'AWS Lambda + API Gateway' },
      { domain: 'Observability', cost: 2_100, label: 'Datadog APM + Logs' },
    ],
  },
  {
    id: 'chain-2',
    service: 'internal-search',
    total: 26_500,
    segments: [
      { domain: 'Data Clouds', cost: 8_500, label: 'Databricks Training Cluster' },
      { domain: 'AI Platforms', cost: 12_000, label: 'Azure OpenAI Deployment' },
      { domain: 'SaaS AI', cost: 6_000, label: 'M365 Copilot Plugin (200 users)' },
    ],
  },
  {
    id: 'chain-3',
    service: 'recommendation-engine',
    total: 71_400,
    segments: [
      { domain: 'AI Platforms', cost: 3_200, label: 'Bedrock Claude 3.5' },
      { domain: 'Public Clouds', cost: 4_200, label: 'SageMaker Endpoint' },
      { domain: 'Observability', cost: 64_000, label: 'Datadog Logs (DEBUG leak)' },
    ],
  },
]
