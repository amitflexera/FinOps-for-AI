// ─── Shared mock data for the entire AI Spend Management prototype ──────────────
// Derived from: FinOps for AI UX Spec, Problem Statement, Market Signals

export const TREND_DATA = [
  { date: 'Apr 1',  api: 2100, infra: 3800, managed: 1200 },
  { date: 'Apr 3',  api: 2350, infra: 4100, managed: 1300 },
  { date: 'Apr 5',  api: 2280, infra: 3950, managed: 1280 },
  { date: 'Apr 7',  api: 2800, infra: 4400, managed: 1400 },
  { date: 'Apr 9',  api: 3100, infra: 4200, managed: 1500 },
  { date: 'Apr 11', api: 3400, infra: 4600, managed: 1600 },
  { date: 'Apr 13', api: 3200, infra: 4300, managed: 1550 },
  { date: 'Apr 15', api: 3600, infra: 4800, managed: 1700 },
  { date: 'Apr 17', api: 3900, infra: 5100, managed: 1800 },
  { date: 'Apr 19', api: 4100, infra: 5400, managed: 1900 },
  { date: 'Apr 21', api: 4400, infra: 5600, managed: 2000 },
  { date: 'Apr 23', api: 4800, infra: 5800, managed: 2100 },
  { date: 'Apr 24', api: 5100, infra: 6100, managed: 2200 },
]

export const OVERVIEW_SUMMARY = {
  totalMTD: 284_730,
  priorMonthTotal: 217_500,
  deltaPercent: 30.9,
  apiCosts: 80_450,
  infraCosts: 172_200,
  managedAICosts: 32_080,
  budgetStatus: { used: 284_730, limit: 320_000, status: 'warning' as const },
}

export const TOP_COST_DRIVERS = [
  { source: 'Azure OpenAI Service', provider: 'azure', mtdCost: 45_230, deltaPercent: 32, icon: '⬡' },
  { source: 'AWS GPU (EC2 P-series)', provider: 'aws',  mtdCost: 38_100, deltaPercent: 18, icon: '▲' },
  { source: 'OpenAI API',            provider: 'openai',mtdCost: 22_450, deltaPercent: -5, icon: '◎' },
  { source: 'GCP Vertex AI',         provider: 'gcp',   mtdCost: 18_800, deltaPercent: 24, icon: '◈' },
  { source: 'AWS SageMaker',         provider: 'aws',   mtdCost: 17_600, deltaPercent: 11, icon: '▲' },
  { source: 'Anthropic API',         provider: 'anthropic', mtdCost: 12_900, deltaPercent: 44, icon: '◉' },
]

export const ANOMALIES = [
  { id: 'a1', severity: 'critical' as const, message: 'Azure OpenAI spend $8,200 above forecast – 3 consecutive days', type: 'spend-spike', link: '/ai-costs/api' },
  { id: 'a2', severity: 'warning'  as const, message: '3 GPU instances below 10% utilisation – $1,840 at risk',         type: 'idle-resource', link: '/ai-costs/infra' },
  { id: 'a3', severity: 'warning'  as const, message: 'ML Engineering budget at 96% – 7 days remaining',                type: 'budget-breach', link: '/budgets/ai' },
  { id: 'a4', severity: 'info'     as const, message: 'Gemini 1.5 Pro detected in 2 teams (unapproved model)',          type: 'unapproved-model', link: '/ai-costs/models' },
]

// ── LLM API costs ──────────────────────────────────────────────────────────────
export const API_PROVIDERS = [
  {
    id: 'azure-openai', name: 'Azure OpenAI', provider: 'azure',
    mtdCost: 45_230, priorCost: 34_200, delta: 32.3,
    models: [
      { model: 'GPT-4o',           mtdCost: 41_100, inputTokens: 412_000_000, outputTokens: 68_000_000, costIn: 2.50, costOut: 10.00, requests: 8_240_000, status: 'approved' as const },
      { model: 'GPT-4o-mini',      mtdCost: 2_900,  inputTokens: 1_930_000_000, outputTokens: 290_000_000, costIn: 0.15, costOut: 0.60, requests: 38_600_000, status: 'approved' as const },
      { model: 'text-embedding-3', mtdCost: 1_230,  inputTokens: 82_000_000, outputTokens: 0, costIn: 0.02, costOut: 0, requests: 2_050_000, status: 'approved' as const },
    ],
    teamAttribution: { 'ML Engineering': 0.56, 'Platform Team': 0.24, 'Customer AI': 0.20 },
    trend: TREND_DATA.map(d => ({ date: d.date, cost: +(d.api * 0.56).toFixed(0) })),
  },
  {
    id: 'openai', name: 'OpenAI', provider: 'openai',
    mtdCost: 22_450, priorCost: 23_600, delta: -4.9,
    models: [
      { model: 'GPT-4o',       mtdCost: 18_200, inputTokens: 182_000_000, outputTokens: 29_000_000, costIn: 2.50,  costOut: 10.00, requests: 3_640_000, status: 'approved' as const },
      { model: 'GPT-4o-mini',  mtdCost: 4_250,  inputTokens: 1_400_000_000, outputTokens: 198_000_000, costIn: 0.15, costOut: 0.60, requests: 28_000_000, status: 'approved' as const },
      { model: 'GPT-4 (legacy)', mtdCost: 2_100, inputTokens: 21_000_000, outputTokens: 4_200_000, costIn: 30.00, costOut: 60.00, requests: 420_000, status: 'review' as const },
    ],
    teamAttribution: { 'Data Science': 0.62, 'Product Eng': 0.38 },
    trend: TREND_DATA.map(d => ({ date: d.date, cost: +(d.api * 0.28).toFixed(0) })),
  },
  {
    id: 'anthropic', name: 'Anthropic', provider: 'anthropic',
    mtdCost: 12_900, priorCost: 8_960, delta: 43.9,
    models: [
      { model: 'Claude 3.5 Sonnet', mtdCost: 8_900, inputTokens: 74_000_000, outputTokens: 12_000_000, costIn: 3.00, costOut: 15.00, requests: 1_480_000, status: 'approved' as const },
      { model: 'Claude 3 Haiku',    mtdCost: 4_000, inputTokens: 400_000_000, outputTokens: 80_000_000, costIn: 0.25, costOut: 1.25, requests: 16_000_000, status: 'approved' as const },
    ],
    teamAttribution: { 'Security AI': 0.48, 'ML Engineering': 0.32, 'Platform Team': 0.20 },
    trend: TREND_DATA.map(d => ({ date: d.date, cost: +(d.api * 0.16).toFixed(0) })),
  },
  {
    id: 'bedrock', name: 'AWS Bedrock', provider: 'aws',
    mtdCost: 3_200, priorCost: 2_960, delta: 8.1,
    models: [
      { model: 'Llama 3 70B',    mtdCost: 2_100, inputTokens: 210_000_000, outputTokens: 42_000_000, costIn: 0.79, costOut: 0.79, requests: 4_200_000, status: 'approved' as const },
      { model: 'Titan Embed G1', mtdCost: 1_100, inputTokens: 550_000_000, outputTokens: 0, costIn: 0.02, costOut: 0, requests: 13_750_000, status: 'approved' as const },
    ],
    teamAttribution: { 'Data Science': 1.0 },
    trend: TREND_DATA.map(d => ({ date: d.date, cost: +(d.api * 0.04).toFixed(0) })),
  },
  {
    id: 'vertex', name: 'Vertex AI / Gemini', provider: 'gcp',
    mtdCost: 2_850, priorCost: 2_480, delta: 14.9,
    models: [
      { model: 'Gemini 1.5 Pro',  mtdCost: 1_600, inputTokens: 16_000_000, outputTokens: 4_000_000, costIn: 3.50, costOut: 10.50, requests: 320_000, status: 'unapproved' as const },
      { model: 'Gemini 1.5 Flash',mtdCost: 1_250, inputTokens: 125_000_000, outputTokens: 31_000_000, costIn: 0.075, costOut: 0.30, requests: 6_250_000, status: 'approved' as const },
    ],
    teamAttribution: { 'Platform Team': 0.60, 'ML Engineering': 0.40 },
    trend: TREND_DATA.map(d => ({ date: d.date, cost: +(d.api * 0.035).toFixed(0) })),
  },
]

// ── GPU Infrastructure ──────────────────────────────────────────────────────────
export const GPU_INSTANCES = [
  {
    id: 'i-abc123', type: 'ml.p3.2xlarge', provider: 'aws', region: 'us-east-1',
    mtdCost: 1_840, avg7dUtil: 4.2, workload: 'inference',
    history: [8,5,3,4,6,4,2,4,5,3,4,6,4,3,5,4,2,3,5,4,3,2,4,3],
    recommendation: { type: 'rightsize', target: 'ml.g4dn.xlarge', savings: 1_400, confidence: 'high' as const, reason: 'GPU utilisation below 10% for 14 consecutive days. g4dn.xlarge provides 65% lower cost with sufficient capacity for inference workloads at this utilisation level.' }
  },
  {
    id: 'i-def456', type: 'ml.p3.8xlarge', provider: 'aws', region: 'us-west-2',
    mtdCost: 7_200, avg7dUtil: 2.8, workload: 'training',
    history: [5,3,2,3,4,2,1,3,4,2,3,5,2,1,4,3,2,1,3,2,1,2,3,2],
    recommendation: { type: 'stop', target: null, savings: 3_200, confidence: 'high' as const, reason: 'Instance has been running for 14 days with under 5% average GPU utilisation. No active SageMaker jobs detected. Recommend stopping immediately.' }
  },
  {
    id: 'i-ghi789', type: 'g4dn.12xlarge', provider: 'aws', region: 'us-east-1',
    mtdCost: 4_900, avg7dUtil: 82.4, workload: 'inference',
    history: [78,82,85,80,84,86,81,82,78,84,85,82,80,83,84,81,82,85,80,82,84,81,83,82],
    recommendation: null
  },
  {
    id: 'vm-azure1', type: 'Standard_NDv4_A100', provider: 'azure', region: 'East US',
    mtdCost: 12_400, avg7dUtil: 76.8, workload: 'training',
    history: [72,78,74,80,76,78,72,75,78,76,80,74,78,72,76,80,74,78,76,72,78,80,76,78],
    recommendation: null
  },
  {
    id: 'vm-azure2', type: 'Standard_NC6s_v3', provider: 'azure', region: 'West Europe',
    mtdCost: 2_100, avg7dUtil: 21.3, workload: 'mixed',
    history: [20,18,24,22,19,21,20,22,24,20,18,22,21,19,23,20,22,18,21,22,20,24,20,21],
    recommendation: { type: 'rightsize', target: 'Standard_NC4as_T4_v3', savings: 1_100, confidence: 'medium' as const, reason: 'Underutilised at 21% average. NC4as_T4_v3 is 52% cheaper and adequate for the detected mixed inference/batch workload pattern.' }
  },
  {
    id: 'gce-gcp1', type: 'a2-highgpu-1g (A100)', provider: 'gcp', region: 'us-central1',
    mtdCost: 6_800, avg7dUtil: 88.2, workload: 'training',
    history: [85,88,90,87,89,88,86,88,90,89,87,88,90,86,89,88,87,90,89,88,87,88,89,88],
    recommendation: null
  },
  {
    id: 'gce-gcp2', type: 'g2-standard-16 (L4)', provider: 'gcp', region: 'europe-west4',
    mtdCost: 2_960, avg7dUtil: 31.4, workload: 'inference',
    history: [28,32,30,34,28,32,34,30,28,32,30,34,28,32,30,34,28,32,30,34,28,32,30,32],
    recommendation: { type: 'rightsize', target: 'g2-standard-8 (L4)', savings: 780, confidence: 'medium' as const, reason: 'Inference workload averages 31% GPU utilisation. Halving compute will maintain performance headroom while reducing cost by ~26%.' }
  },
]

// ── Models ──────────────────────────────────────────────────────────────────────
export const ALL_MODELS = [
  { model: 'GPT-4o',           provider: 'openai',    mtdCost: 59_300, requests: 11_880_000, costPer1k: 0.0050, status: 'approved'   as const },
  { model: 'GPT-4o-mini',      provider: 'openai',    mtdCost: 7_150,  requests: 66_600_000, costPer1k: 0.0001, status: 'approved'   as const },
  { model: 'Claude 3.5 Sonnet',provider: 'anthropic', mtdCost: 8_900,  requests: 1_480_000,  costPer1k: 0.0060, status: 'approved'   as const },
  { model: 'Claude 3 Haiku',   provider: 'anthropic', mtdCost: 4_000,  requests: 16_000_000, costPer1k: 0.0003, status: 'approved'   as const },
  { model: 'GPT-4 (legacy)',   provider: 'openai',    mtdCost: 2_100,  requests: 420_000,    costPer1k: 0.0500, status: 'review'     as const },
  { model: 'Gemini 1.5 Pro',   provider: 'gcp',       mtdCost: 1_600,  requests: 320_000,    costPer1k: 0.0050, status: 'unapproved' as const },
  { model: 'Gemini 1.5 Flash', provider: 'gcp',       mtdCost: 1_250,  requests: 6_250_000,  costPer1k: 0.0002, status: 'approved'   as const },
  { model: 'Llama 3 70B',      provider: 'aws',       mtdCost: 2_100,  requests: 4_200_000,  costPer1k: 0.0005, status: 'approved'   as const },
  { model: 'Titan Embed G1',   provider: 'aws',       mtdCost: 1_100,  requests: 13_750_000, costPer1k: 0.0001, status: 'approved'   as const },
]

export const MODEL_SPECS: Record<string, { inputPer1M: number; outputPer1M: number; contextK: number; latencyMs: string; quality: number }> = {
  'GPT-4o':            { inputPer1M: 2.50,  outputPer1M: 10.00, contextK: 128, latencyMs: '800–1200', quality: 91 },
  'GPT-4o-mini':       { inputPer1M: 0.15,  outputPer1M: 0.60,  contextK: 128, latencyMs: '200–500',  quality: 82 },
  'GPT-4 (legacy)':    { inputPer1M: 30.00, outputPer1M: 60.00, contextK: 128, latencyMs: '1000–1800',quality: 89 },
  'Claude 3.5 Sonnet': { inputPer1M: 3.00,  outputPer1M: 15.00, contextK: 200, latencyMs: '900–1400', quality: 93 },
  'Claude 3 Haiku':    { inputPer1M: 0.25,  outputPer1M: 1.25,  contextK: 200, latencyMs: '150–350',  quality: 74 },
  'Gemini 1.5 Pro':    { inputPer1M: 3.50,  outputPer1M: 10.50, contextK: 1000,latencyMs: '700–1200', quality: 88 },
  'Gemini 1.5 Flash':  { inputPer1M: 0.075, outputPer1M: 0.30,  contextK: 1000,latencyMs: '200–500',  quality: 76 },
  'Llama 3 70B':       { inputPer1M: 0.79,  outputPer1M: 0.79,  contextK: 8,   latencyMs: '400–900',  quality: 79 },
}

// ── Budgets ─────────────────────────────────────────────────────────────────────
export const BUDGETS = [
  { id: 'b1', name: 'ML Engineering – All AI',     period: 'Monthly', limit: 50_000, used: 48_200, status: 'breach'  as const, teams: ['ML Engineering'],    lastAlert: 'Today at 9:14 AM' },
  { id: 'b2', name: 'Azure OpenAI Production',     period: 'Monthly', limit: 40_000, used: 32_400, status: 'warning' as const, teams: ['All teams'],          lastAlert: 'Yesterday' },
  { id: 'b3', name: 'OpenAI Dev / Test',           period: 'Monthly', limit: 5_000,  used: 1_200,  status: 'ok'      as const, teams: ['Engineering Pods'],   lastAlert: null },
  { id: 'b4', name: 'GPU Training – Q2',           period: 'Quarterly',limit: 120_000,used: 38_100, status: 'ok'    as const, teams: ['Data Science'],        lastAlert: null },
  { id: 'b5', name: 'Anthropic – Security AI',     period: 'Monthly', limit: 15_000, used: 8_900,  status: 'ok'      as const, teams: ['Security AI'],        lastAlert: null },
  { id: 'b6', name: 'GCP AI (All services)',       period: 'Monthly', limit: 25_000, used: 21_650, status: 'warning' as const, teams: ['Platform Team'],      lastAlert: '2 days ago' },
]

// ── Market signals (from FinOps for AI – Signals page) ──────────────────────────
export const MARKET_SIGNALS = [
  {
    id: 's1', category: 'Macro Trend', priority: 'critical',
    title: '"2026 is about Can we afford it?"',
    body: 'The market has moved through three phases: 2024 was about building AI. 2025 was about scaling AI. 2026 is the FinOps year for AI — enterprise CFOs are now demanding ROI accountability for every dollar of AI spend.',
    source: 'FinOut Community Meeting',
    tags: ['TokenOps', 'CFO', 'ROI']
  },
  {
    id: 's2', category: 'Emerging Discipline', priority: 'high',
    title: 'TokenOps — FinOps for Tokens',
    body: 'A new operational discipline is crystallising: Token Economics — the practice of managing, allocating, and optimising LLM API token consumption across teams and applications. Teams are adopting approved model lists enforced via Terraform.',
    source: 'FinOut Internal Meeting',
    tags: ['TokenOps', 'Governance', 'Terraform']
  },
  {
    id: 's3', category: 'Tool Spotlight', priority: 'high',
    title: 'Inferwise — Shift-Left AI Cost Governance',
    body: 'Open-source FinOps CLI that scans codebases for LLM API calls and estimates token costs at commit time. A single model swap (Haiku → Opus) buried in a PR can silently 10× monthly costs. Inferwise catches it before merge. Commands: npx inferwise estimate, diff, audit, fix, calibrate.',
    source: 'GitHub: inferwise/inferwise',
    tags: ['DevFinOps', 'CLI', 'CI/CD'],
    url: 'https://github.com/inferwise/inferwise'
  },
  {
    id: 's4', category: 'Value Bridge', priority: 'high',
    title: 'AI Value Metrics — Engineering ↔ CFO Bridge',
    body: '"AI Value metrics are going to be the bridge between engineering\'s desire for performance and the CFO\'s demand for a sustainable, unit-economic-based return on AI investment." Unit economics (cost per inference, cost per 1M tokens) are becoming mandatory CFO metrics.',
    source: 'FinOut Community',
    tags: ['ROI', 'Unit Economics', 'CFO']
  },
  {
    id: 's5', category: 'Market Move', priority: 'medium',
    title: 'Vantage Rapid AI Expansion',
    body: 'Vantage shipped OpenAI (GA), Anthropic (GA), Cursor, and LLM token allocation (preview) in 2025–2026. Moving from cloud cost management into full AI API cost governance. Token allocation preview signals the market direction.',
    source: 'vantage.sh blog',
    tags: ['Competitor', 'Vantage', 'LLM API']
  },
  {
    id: 's6', category: 'Agentic AI', priority: 'medium',
    title: 'FinOps for Agents — New Unit Economics',
    body: 'Agentic AI systems introduce new cost primitives: loop limits (max iterations per task), tool call caps, and outcome-based pricing. Seat-based SaaS is evolving to token-based hybrid pricing. FinOps tools must adapt to agentic cost shapes.',
    source: 'InfoWorld — FinOps for Agents',
    tags: ['Agents', 'Agentic AI', 'Pricing Models']
  },
]

// ── Competitor data (from FinOps for AI competitor page) ────────────────────────
export const COMPETITORS = [
  {
    id: 'vantage', name: 'Vantage', logo: '◆', category: 'Cloud Cost Management',
    positioning: 'Cloud cost management with expanding AI API cost coverage. Fastest mover in AI API integration space.',
    aiFeatures: ['OpenAI (GA)', 'Anthropic (GA)', 'Cursor costs', 'LLM token allocation (preview)'],
    strengths: ['Fast AI feature shipping', 'Strong OpenAI/Anthropic coverage', 'Clean UX'],
    gaps: ['No commitment planning for AI', 'No GPU rightsizing', 'No cross-cloud AI ROI', 'No policy enforcement'],
    url: 'https://www.vantage.sh',
    threat: 'high' as const
  },
  {
    id: 'ternary', name: 'Ternary', logo: '◇', category: 'GCP-first Cloud Cost',
    positioning: 'GCP-first cloud cost management with custom AI cost dashboard. Expanding multi-cloud.',
    aiFeatures: ['Custom AI cost dashboard (GA)', 'GCP Vertex AI costs'],
    strengths: ['GCP depth', 'Custom dashboard flexibility'],
    gaps: ['GCP-centric (limited AWS/Azure)', 'No LLM API tracking', 'No token-level attribution', 'Smaller market coverage'],
    url: 'https://ternary.app',
    threat: 'medium' as const
  },
  {
    id: 'apptio', name: 'Apptio (IBM)', logo: '◈', category: 'ITFM / TBM Platform',
    positioning: 'Top-down ITFM/TBM with AI TCO module. Enterprise finance framing, not operational FinOps.',
    aiFeatures: ['AI TCO dashboard', 'AI usage tracking', 'IT financial management'],
    strengths: ['Enterprise finance relationships', 'CFO credibility', 'Top-down TCO view'],
    gaps: ['No LLM API integration', 'Not operational FinOps', 'IBM sales motion', 'No real-time alerting'],
    url: 'https://www.apptio.com',
    threat: 'medium' as const
  },
  {
    id: 'inferwise', name: 'Inferwise', logo: '⌘', category: 'Developer CLI (OSS)',
    positioning: 'Developer-facing FinOps CLI for LLM API cost governance at commit time. Open source signal.',
    aiFeatures: ['LLM cost scanning', 'Branch cost diff', 'Model audit/swap', 'GitHub Actions integration', 'MCP Server'],
    strengths: ['Developer-native', 'Shift-left approach', 'Multi-provider support', 'Free/OSS'],
    gaps: ['CLI only — no enterprise UI', 'No cloud infra cost view', 'No allocation/chargeback', 'No commitment planning'],
    url: 'https://github.com/inferwise/inferwise',
    threat: 'low' as const
  },
]

export const CAPABILITY_MATRIX = [
  { capability: 'GPU / VM Cost Visibility',        vantage: 'yes', ternary: 'yes', apptio: 'yes', flexera: 'yes', opportunity: '' },
  { capability: 'OpenAI API Cost Tracking',        vantage: 'yes', ternary: 'no',  apptio: 'no',  flexera: 'gap', opportunity: 'Must-Have' },
  { capability: 'Anthropic API Cost Tracking',     vantage: 'yes', ternary: 'no',  apptio: 'no',  flexera: 'gap', opportunity: 'Must-Have' },
  { capability: 'Azure OpenAI Cost Tracking',      vantage: 'no',  ternary: 'no',  apptio: 'partial', flexera: 'gap', opportunity: 'Must-Have' },
  { capability: 'AWS Bedrock Cost Tracking',       vantage: 'no',  ternary: 'no',  apptio: 'no',  flexera: 'gap', opportunity: 'Must-Have' },
  { capability: 'Vertex AI / Gemini Tracking',     vantage: 'no',  ternary: 'partial', apptio: 'no', flexera: 'gap', opportunity: 'Must-Have' },
  { capability: 'Token-Level Allocation',          vantage: 'preview', ternary: 'no', apptio: 'no', flexera: 'gap', opportunity: 'High Value' },
  { capability: 'AI ROI / Value Metrics',          vantage: 'no',  ternary: 'no',  apptio: 'partial', flexera: 'gap', opportunity: 'Differentiator' },
  { capability: 'Commitment Planning for AI',      vantage: 'no',  ternary: 'no',  apptio: 'no',  flexera: 'yes', opportunity: 'Differentiator ★' },
  { capability: 'GPU Rightsizing',                 vantage: 'no',  ternary: 'no',  apptio: 'no',  flexera: 'gap', opportunity: 'Differentiator ★' },
  { capability: 'Enterprise Chargeback for AI',    vantage: 'no',  ternary: 'no',  apptio: 'partial', flexera: 'yes', opportunity: 'Differentiator ★' },
  { capability: 'Budget Alerts for AI Spend',      vantage: 'yes', ternary: 'yes', apptio: 'yes', flexera: 'gap', opportunity: 'Must-Have' },
  { capability: 'Approved Model Enforcement',      vantage: 'no',  ternary: 'no',  apptio: 'no',  flexera: 'gap', opportunity: 'High Value' },
]

// ── Formatters ───────────────────────────────────────────────────────────────────
export function fmtUSD(n: number, decimals = 0) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `$${(n / 1_000).toFixed(0)}K`
  return `$${n.toFixed(decimals)}`
}

export function fmtTokens(n: number) {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000)         return `${(n / 1_000).toFixed(0)}K`
  return `${n}`
}

export function fmtDelta(d: number) {
  return `${d > 0 ? '+' : ''}${d.toFixed(1)}%`
}
