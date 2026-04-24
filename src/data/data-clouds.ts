// ─── Data Clouds domain mock data ───────────────────────────────────────────

export const DATA_CLOUDS_SUMMARY = {
  totalMTD: 19_580,
  prior: 18_100,
  delta: 8.2,
  databricks: 12_400,
  snowflake: 5_980,
  bigqueryML: 1_200,
  lastUpdated: '2026-04-24T04:00:00Z',
}

export const DATABRICKS_WORKSPACES = [
  {
    id: 'ws-1', name: 'ml-training-prod', mtdCost: 8_500, dbuConsumed: 42_000,
    clusters: [
      { id: 'c-1', name: 'team-dev', type: 'all-purpose' as const, mtdCost: 3_200, dbu: 16_000, avgUtil: 38, autoTerminate: false, autoTermMin: 0, idlePct: 60 },
      { id: 'c-2', name: 'nightly-etl', type: 'jobs' as const, mtdCost: 2_100, dbu: 10_500, avgUtil: 82, autoTerminate: true, autoTermMin: 15, idlePct: 12 },
      { id: 'c-3', name: 'mosaic-serving', type: 'model-serving' as const, mtdCost: 1_800, dbu: 9_000, avgUtil: 71, autoTerminate: false, autoTermMin: 0, idlePct: 18 },
      { id: 'c-4', name: 'sql-analytics', type: 'sql' as const, mtdCost: 1_400, dbu: 6_500, avgUtil: 45, autoTerminate: true, autoTermMin: 30, idlePct: 35 },
    ],
    commitment: { committed: 1_000, used: 620, utilPct: 62, wasteDbu: 380, wasteCost: 2_280 },
  },
  {
    id: 'ws-2', name: 'data-science-sandbox', mtdCost: 2_800, dbuConsumed: 14_000,
    clusters: [
      { id: 'c-5', name: 'explore-cluster', type: 'all-purpose' as const, mtdCost: 1_600, dbu: 8_000, avgUtil: 22, autoTerminate: true, autoTermMin: 60, idlePct: 72 },
      { id: 'c-6', name: 'batch-processing', type: 'jobs' as const, mtdCost: 1_200, dbu: 6_000, avgUtil: 78, autoTerminate: true, autoTermMin: 10, idlePct: 8 },
    ],
    commitment: null,
  },
  {
    id: 'ws-3', name: 'feature-store', mtdCost: 1_100, dbuConsumed: 5_500,
    clusters: [
      { id: 'c-7', name: 'feature-compute', type: 'jobs' as const, mtdCost: 1_100, dbu: 5_500, avgUtil: 65, autoTerminate: true, autoTermMin: 15, idlePct: 20 },
    ],
    commitment: null,
  },
]

export const SNOWFLAKE_DATA = {
  totalMTD: 5_980,
  prior: 5_600,
  delta: 6.8,
  warehouses: [
    { name: 'ML_TRAINING_WH', credits: 180, cost: 2_340, autoSuspend: true, suspendSec: 300, avgUtil: 58 },
    { name: 'CORTEX_AI_WH', credits: 120, cost: 1_560, autoSuspend: true, suspendSec: 60, avgUtil: 74 },
    { name: 'ANALYTICS_WH', credits: 80, cost: 1_040, autoSuspend: true, suspendSec: 600, avgUtil: 34 },
    { name: 'ETL_WH', credits: 80, cost: 1_040, autoSuspend: false, suspendSec: 0, avgUtil: 42 },
  ],
  cortexAI: {
    totalCost: 1_200,
    functions: [
      { name: 'COMPLETE', calls: 84_000, cost: 680 },
      { name: 'EXTRACT', calls: 42_000, cost: 320 },
      { name: 'SENTIMENT', calls: 28_000, cost: 200 },
    ],
    vsExternalLLM: { cortex: 1_200, externalEquiv: 800, label: 'Cortex AI is 50% more expensive for these workloads vs. OpenAI GPT-4o-mini' },
  },
}

export const BIGQUERY_ML_DATA = {
  totalMTD: 1_200,
  prior: 900,
  delta: 33.3,
  breakdown: [
    { category: 'ML Model Training', cost: 640, slotHours: 320 },
    { category: 'Predictions', cost: 380, rows: 12_000_000 },
    { category: 'Feature Store', cost: 180 },
  ],
}

export const DATA_CLOUDS_TREND = Array.from({ length: 24 }, (_, i) => ({
  date: `Apr ${i + 1}`,
  databricks: 350 + Math.round(i * 15 + Math.sin(i / 3) * 50),
  snowflake: 180 + Math.round(i * 8),
  bigqueryML: 30 + Math.round(i * 2),
}))
