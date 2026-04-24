// ─── AI Platforms domain mock data ──────────────────────────────────────────

export const PLATFORMS_SUMMARY = {
  totalMTD: 80_450,
  prior: 62_300,
  delta: 29.1,
  providerCount: 5,
  modelCount: 9,
  lastUpdated: '2026-04-24T08:15:00Z',
}

export const API_PROVIDERS = [
  {
    id: 'azure-openai', name: 'Azure OpenAI', provider: 'azure', color: 'var(--color-azure)',
    mtdCost: 45_230, priorCost: 34_200, delta: 32.3,
    models: [
      { model: 'GPT-4o', mtdCost: 41_100, inputTokens: 412_000_000, outputTokens: 68_000_000, costIn: 2.50, costOut: 10.00, requests: 8_240_000, status: 'approved' as const },
      { model: 'GPT-4o-mini', mtdCost: 2_900, inputTokens: 1_930_000_000, outputTokens: 290_000_000, costIn: 0.15, costOut: 0.60, requests: 38_600_000, status: 'approved' as const },
      { model: 'text-embedding-3', mtdCost: 1_230, inputTokens: 82_000_000, outputTokens: 0, costIn: 0.02, costOut: 0, requests: 2_050_000, status: 'approved' as const },
    ],
    teamAttribution: [
      { team: 'ML Engineering', pct: 0.56, cost: 25_329 },
      { team: 'Platform Team', pct: 0.24, cost: 10_855 },
      { team: 'Customer AI', pct: 0.20, cost: 9_046 },
    ],
    deployment: 'PTU (Provisioned Throughput Units)',
  },
  {
    id: 'openai', name: 'OpenAI', provider: 'openai', color: 'var(--color-openai)',
    mtdCost: 22_450, priorCost: 23_600, delta: -4.9,
    models: [
      { model: 'GPT-4o', mtdCost: 18_200, inputTokens: 182_000_000, outputTokens: 29_000_000, costIn: 2.50, costOut: 10.00, requests: 3_640_000, status: 'approved' as const },
      { model: 'GPT-4o-mini', mtdCost: 4_250, inputTokens: 1_400_000_000, outputTokens: 198_000_000, costIn: 0.15, costOut: 0.60, requests: 28_000_000, status: 'approved' as const },
    ],
    teamAttribution: [
      { team: 'Data Science', pct: 0.62, cost: 13_919 },
      { team: 'Product Eng', pct: 0.38, cost: 8_531 },
    ],
    deployment: 'Pay-as-you-go',
  },
  {
    id: 'anthropic', name: 'Anthropic', provider: 'anthropic', color: 'var(--color-anthropic)',
    mtdCost: 12_900, priorCost: 8_960, delta: 43.9,
    models: [
      { model: 'Claude 3.5 Sonnet', mtdCost: 8_900, inputTokens: 74_000_000, outputTokens: 12_000_000, costIn: 3.00, costOut: 15.00, requests: 1_480_000, status: 'approved' as const },
      { model: 'Claude 3 Haiku', mtdCost: 4_000, inputTokens: 400_000_000, outputTokens: 80_000_000, costIn: 0.25, costOut: 1.25, requests: 16_000_000, status: 'approved' as const },
    ],
    teamAttribution: [
      { team: 'Security AI', pct: 0.48, cost: 6_192 },
      { team: 'ML Engineering', pct: 0.32, cost: 4_128 },
      { team: 'Platform Team', pct: 0.20, cost: 2_580 },
    ],
    deployment: 'Pay-as-you-go + Prompt Caching',
  },
]

export const ALL_MODELS = [
  { model: 'GPT-4o', provider: 'openai', mtdCost: 59_300, requests: 11_880_000, costPer1k: 0.0050, status: 'approved' as const },
  { model: 'GPT-4o-mini', provider: 'openai', mtdCost: 7_150, requests: 66_600_000, costPer1k: 0.0001, status: 'approved' as const },
  { model: 'Claude 3.5 Sonnet', provider: 'anthropic', mtdCost: 8_900, requests: 1_480_000, costPer1k: 0.0060, status: 'approved' as const },
  { model: 'Claude 3 Haiku', provider: 'anthropic', mtdCost: 4_000, requests: 16_000_000, costPer1k: 0.0003, status: 'approved' as const },
  { model: 'Gemini 1.5 Pro', provider: 'gcp', mtdCost: 1_600, requests: 320_000, costPer1k: 0.0050, status: 'unapproved' as const },
  { model: 'Gemini 1.5 Flash', provider: 'gcp', mtdCost: 1_250, requests: 6_250_000, costPer1k: 0.0002, status: 'approved' as const },
  { model: 'Llama 3 70B', provider: 'aws', mtdCost: 2_100, requests: 4_200_000, costPer1k: 0.0005, status: 'approved' as const },
]

export const MODEL_SPECS: Record<string, { inputPer1M: number; outputPer1M: number; contextK: number; latencyMs: string; quality: number }> = {
  'GPT-4o': { inputPer1M: 2.50, outputPer1M: 10.00, contextK: 128, latencyMs: '800–1200', quality: 91 },
  'GPT-4o-mini': { inputPer1M: 0.15, outputPer1M: 0.60, contextK: 128, latencyMs: '200–500', quality: 82 },
  'Claude 3.5 Sonnet': { inputPer1M: 3.00, outputPer1M: 15.00, contextK: 200, latencyMs: '900–1400', quality: 93 },
  'Claude 3 Haiku': { inputPer1M: 0.25, outputPer1M: 1.25, contextK: 200, latencyMs: '150–350', quality: 74 },
  'Gemini 1.5 Pro': { inputPer1M: 3.50, outputPer1M: 10.50, contextK: 1000, latencyMs: '700–1200', quality: 88 },
  'Gemini 1.5 Flash': { inputPer1M: 0.075, outputPer1M: 0.30, contextK: 1000, latencyMs: '200–500', quality: 76 },
  'Llama 3 70B': { inputPer1M: 0.79, outputPer1M: 0.79, contextK: 8, latencyMs: '400–900', quality: 79 },
}

export const PLATFORMS_TREND = Array.from({ length: 24 }, (_, i) => ({
  date: `Apr ${i + 1}`,
  azureOpenai: 1200 + Math.round(i * 50 + Math.sin(i / 3) * 200),
  openai: 600 + Math.round(i * 25),
  anthropic: 300 + Math.round(i * 18 + (i > 15 ? 100 : 0)),
  bedrock: 80 + Math.round(i * 5),
  vertex: 60 + Math.round(i * 4),
}))
