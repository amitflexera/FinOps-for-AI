// ─── Public Clouds domain mock data ─────────────────────────────────────────

export const PUBLIC_CLOUDS_SUMMARY = {
  totalMTD: 98_200,
  prior: 86_100,
  delta: 14.1,
  gpuSpend: 58_200,
  managedAI: 32_400,
  aiStorage: 7_600,
  lastUpdated: '2026-04-24T06:00:00Z',
}

export const GPU_INSTANCES = [
  { id: 'i-abc123', type: 'ml.p3.2xlarge', provider: 'aws', region: 'us-east-1', mtdCost: 1_840, avg7dUtil: 4.2, workload: 'inference' as const, team: 'ML Engineering', service: 'recommendation-engine',
    history: [8,5,3,4,6,4,2,4,5,3,4,6,4,3,5,4,2,3,5,4,3,2,4,3],
    recommendation: { type: 'rightsize' as const, target: 'ml.g4dn.xlarge', savings: 1_400, confidence: 'high' as const, reason: 'GPU util below 10% for 14 days. g4dn.xlarge provides 65% lower cost.' }
  },
  { id: 'i-def456', type: 'ml.p3.8xlarge', provider: 'aws', region: 'us-west-2', mtdCost: 7_200, avg7dUtil: 2.8, workload: 'training' as const, team: 'Data Science', service: 'model-training',
    history: [5,3,2,3,4,2,1,3,4,2,3,5,2,1,4,3,2,1,3,2,1,2,3,2],
    recommendation: { type: 'stop' as const, target: null, savings: 3_200, confidence: 'high' as const, reason: 'Running 14 days with <5% util. No active SageMaker jobs.' }
  },
  { id: 'i-ghi789', type: 'g4dn.12xlarge', provider: 'aws', region: 'us-east-1', mtdCost: 4_900, avg7dUtil: 82.4, workload: 'inference' as const, team: 'Platform Team', service: 'chat-assistant',
    history: [78,82,85,80,84,86,81,82,78,84,85,82,80,83,84,81,82,85,80,82,84,81,83,82],
    recommendation: null
  },
  { id: 'vm-azure1', type: 'Standard_NDv4_A100', provider: 'azure', region: 'East US', mtdCost: 12_400, avg7dUtil: 76.8, workload: 'training' as const, team: 'ML Engineering', service: 'llm-finetuning',
    history: [72,78,74,80,76,78,72,75,78,76,80,74,78,72,76,80,74,78,76,72,78,80,76,78],
    recommendation: null
  },
  { id: 'vm-azure2', type: 'Standard_NC6s_v3', provider: 'azure', region: 'West Europe', mtdCost: 2_100, avg7dUtil: 21.3, workload: 'mixed' as const, team: 'Customer AI', service: 'embedding-service',
    history: [20,18,24,22,19,21,20,22,24,20,18,22,21,19,23,20,22,18,21,22,20,24,20,21],
    recommendation: { type: 'rightsize' as const, target: 'Standard_NC4as_T4_v3', savings: 1_100, confidence: 'medium' as const, reason: 'Underutilised at 21%. NC4as_T4_v3 is 52% cheaper.' }
  },
  { id: 'gce-gcp1', type: 'a2-highgpu-1g (A100)', provider: 'gcp', region: 'us-central1', mtdCost: 6_800, avg7dUtil: 88.2, workload: 'training' as const, team: 'Data Science', service: 'vision-model',
    history: [85,88,90,87,89,88,86,88,90,89,87,88,90,86,89,88,87,90,89,88,87,88,89,88],
    recommendation: null
  },
  { id: 'gce-gcp2', type: 'g2-standard-16 (L4)', provider: 'gcp', region: 'europe-west4', mtdCost: 2_960, avg7dUtil: 31.4, workload: 'inference' as const, team: 'Platform Team', service: 'search-ranking',
    history: [28,32,30,34,28,32,34,30,28,32,30,34,28,32,30,34,28,32,30,34,28,32,30,32],
    recommendation: { type: 'rightsize' as const, target: 'g2-standard-8 (L4)', savings: 780, confidence: 'medium' as const, reason: 'Inference averages 31% util. Half compute saves ~26%.' }
  },
]

export const SAGEMAKER_DATA = {
  totalMTD: 17_600,
  prior: 15_800,
  delta: 11.4,
  breakdown: [
    { category: 'Training Jobs', cost: 8_200, jobs: 142, avgCostPerJob: 57.7 },
    { category: 'Inference Endpoints', cost: 6_800, endpoints: 8, avgUtil: 64 },
    { category: 'Notebooks', cost: 1_400, instances: 24 },
    { category: 'Processing Jobs', cost: 1_200, jobs: 86 },
  ],
  topJobs: [
    { name: 'llm-finetune-gpt4o-apr', cost: 3_200, duration: '18h 42m', instance: 'ml.p3.8xlarge', team: 'ML Engineering' },
    { name: 'vision-model-retrain', cost: 1_800, duration: '12h 15m', instance: 'ml.p3.2xlarge', team: 'Data Science' },
    { name: 'embeddings-nightly', cost: 980, duration: '4h 30m', instance: 'ml.g4dn.xlarge', team: 'Platform Team' },
  ],
}

export const BEDROCK_DATA = {
  totalMTD: 3_200,
  prior: 2_960,
  delta: 8.1,
  models: [
    { model: 'Llama 3 70B', cost: 2_100, invocations: 4_200_000, onDemand: true },
    { model: 'Titan Embed G1', cost: 1_100, invocations: 13_750_000, onDemand: true },
  ],
  provisionedThroughput: { enabled: false, cost: 0 },
}

export const CLOUD_TREND = Array.from({ length: 24 }, (_, i) => ({
  date: `Apr ${i + 1}`,
  gpu: 1800 + Math.round(Math.sin(i / 3) * 200 + i * 30),
  sagemaker: 500 + Math.round(i * 18),
  bedrock: 80 + Math.round(i * 5),
  storage: 200 + Math.round(i * 8),
}))
