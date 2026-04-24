// ─── Budgets & Recommendations mock data ────────────────────────────────────

export const BUDGETS = [
  { id: 'b1', name: 'ML Engineering – All AI', domain: 'Cross-Domain', period: 'Monthly' as const, limit: 50_000, used: 48_200, status: 'breach' as const, teams: ['ML Engineering'], lastAlert: 'Today at 9:14 AM', forecastEnd: 52_400 },
  { id: 'b2', name: 'Azure OpenAI Production', domain: 'AI Platforms', period: 'Monthly' as const, limit: 40_000, used: 32_400, status: 'warning' as const, teams: ['All teams'], lastAlert: 'Yesterday', forecastEnd: 38_800 },
  { id: 'b3', name: 'OpenAI Dev / Test', domain: 'AI Platforms', period: 'Monthly' as const, limit: 5_000, used: 1_200, status: 'ok' as const, teams: ['Engineering Pods'], lastAlert: null, forecastEnd: 1_800 },
  { id: 'b4', name: 'GPU Training – Q2', domain: 'Public Clouds', period: 'Quarterly' as const, limit: 120_000, used: 38_100, status: 'ok' as const, teams: ['Data Science'], lastAlert: null, forecastEnd: 48_000 },
  { id: 'b5', name: 'Anthropic – Security AI', domain: 'AI Platforms', period: 'Monthly' as const, limit: 15_000, used: 8_900, status: 'ok' as const, teams: ['Security AI'], lastAlert: null, forecastEnd: 11_200 },
  { id: 'b6', name: 'GCP AI (All services)', domain: 'Public Clouds', period: 'Monthly' as const, limit: 25_000, used: 21_650, status: 'warning' as const, teams: ['Platform Team'], lastAlert: '2 days ago', forecastEnd: 27_200 },
  { id: 'b7', name: 'Datadog Observability', domain: 'Observability', period: 'Monthly' as const, limit: 20_000, used: 18_400, status: 'warning' as const, teams: ['MLOps'], lastAlert: 'Today', forecastEnd: 28_600 },
  { id: 'b8', name: 'SaaS AI – Total', domain: 'SaaS AI', period: 'Monthly' as const, limit: 60_000, used: 52_400, status: 'warning' as const, teams: ['IT'], lastAlert: '3 days ago', forecastEnd: 55_800 },
  { id: 'b9', name: 'Databricks ML', domain: 'Data Clouds', period: 'Monthly' as const, limit: 15_000, used: 12_400, status: 'warning' as const, teams: ['Data Science'], lastAlert: '1 day ago', forecastEnd: 16_200 },
]

export interface Recommendation {
  id: string
  domain: string
  type: string
  resource: string
  currentState: string
  recommendedState: string
  monthlySavings: number
  confidence: 'high' | 'medium' | 'low'
  reason: string
  owner: string
  status: 'new' | 'accepted' | 'snoozed' | 'dismissed'
}

export const RECOMMENDATIONS: Recommendation[] = [
  { id: 'r1', domain: 'Observability', type: 'Log Verbosity', resource: 'recommendation-engine', currentState: 'DEBUG logging in production', recommendedState: 'Change to INFO', monthlySavings: 64_000, confidence: 'high', reason: 'DEBUG logging since Mar 28. 500GB/day vs normal 50GB/day. 10x ingestion cost.', owner: 'ML Engineering', status: 'new' },
  { id: 'r2', domain: 'AI Platforms', type: 'Model Downgrade', resource: 'GPT-4o → GPT-4o-mini', currentState: 'GPT-4o for summarisation tasks', recommendedState: 'GPT-4o-mini', monthlySavings: 16_300, confidence: 'high', reason: '89% cost reduction. GPT-4o-mini adequate for summarisation use case (15% quality delta acceptable).', owner: 'ML Engineering', status: 'new' },
  { id: 'r3', domain: 'SaaS AI', type: 'License Reclamation', resource: 'M365 Copilot – 373 seats', currentState: '373 seats inactive 60+ days', recommendedState: 'Reclaim to 627 seats', monthlySavings: 11_190, confidence: 'high', reason: '37.3% of seats unused for 60+ days. Annual saving: $134K.', owner: 'IT', status: 'new' },
  { id: 'r4', domain: 'Public Clouds', type: 'GPU Rightsizing', resource: 'ml.p3.8xlarge (i-def456)', currentState: 'Running 14 days, 2.8% util', recommendedState: 'Stop instance', monthlySavings: 3_200, confidence: 'high', reason: 'No active SageMaker jobs. Instance idle 14 days.', owner: 'Data Science', status: 'new' },
  { id: 'r5', domain: 'Observability', type: 'Cardinality Reduction', resource: 'checkout_funnel metric', currentState: 'user_id tag – 2.4M cardinality', recommendedState: 'Remove user_id tag dimension', monthlySavings: 18_000, confidence: 'high', reason: 'Unbounded tag dimension added Apr 15. +400% cardinality.', owner: 'Commerce', status: 'new' },
  { id: 'r6', domain: 'Public Clouds', type: 'GPU Rightsizing', resource: 'ml.p3.2xlarge (i-abc123)', currentState: '4.2% GPU utilisation', recommendedState: 'Rightsize to ml.g4dn.xlarge', monthlySavings: 1_400, confidence: 'high', reason: 'Below 10% util for 14 days. g4dn.xlarge provides sufficient capacity.', owner: 'ML Engineering', status: 'new' },
  { id: 'r7', domain: 'Data Clouds', type: 'Auto-Termination', resource: 'team-dev cluster', currentState: 'Running 24/7, idle 60%', recommendedState: 'Enable auto-terminate after 30 min', monthlySavings: 1_920, confidence: 'high', reason: 'All-purpose cluster running 24/7 with 60% idle time.', owner: 'Data Science', status: 'new' },
  { id: 'r8', domain: 'Data Clouds', type: 'Compute Shift', resource: 'Databricks all-purpose → jobs', currentState: 'All-purpose for batch workloads', recommendedState: 'Shift to jobs compute', monthlySavings: 1_800, confidence: 'medium', reason: 'Detected batch workload pattern on all-purpose cluster. Jobs compute is 40% cheaper.', owner: 'Data Science', status: 'new' },
  { id: 'r9', domain: 'SaaS AI', type: 'License Reclamation', resource: 'GitHub Copilot – 120 seats', currentState: '120 seats inactive 60+ days', recommendedState: 'Reclaim to 480 seats', monthlySavings: 2_280, confidence: 'medium', reason: '20% of seats unused. Annual saving: $27K.', owner: 'Engineering', status: 'new' },
  { id: 'r10', domain: 'Observability', type: 'Tool Overlap', resource: 'Datadog + Dynatrace overlap', currentState: 'Both tools monitoring same 12 services', recommendedState: 'Consolidate to single vendor for overlapping services', monthlySavings: 2_100, confidence: 'medium', reason: '12 services instrumented in both Datadog and Dynatrace. Estimated duplication cost.', owner: 'MLOps', status: 'new' },
]
