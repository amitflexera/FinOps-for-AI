// ─── SaaS AI Tools domain mock data ─────────────────────────────────────────

export const SAAS_SUMMARY = {
  totalMTD: 52_400,
  prior: 49_200,
  delta: 6.5,
  totalLicensed: 2_460,
  totalActive: 1_587,
  overallAdoption: 64.5,
  shadowAlertCount: 3,
  lastUpdated: '2026-04-23T12:00:00Z',
}

export interface SaaSVendor {
  id: string
  name: string
  product: string
  color: string
  monthlyCostPerSeat: number
  licensedSeats: number
  activeUsers30d: number
  adoptionPct: number
  totalMonthlyCost: number
  inactiveSeats60d: number
  reclamationAnnual: number
  renewalDate: string
  departments: Array<{ dept: string; licensed: number; active: number; adoptionPct: number }>
  features?: Array<{ feature: string; activeUsers: number; interactions: number }>
}

export const SAAS_VENDORS: SaaSVendor[] = [
  {
    id: 'm365-copilot', name: 'Microsoft 365 Copilot', product: 'M365 Copilot', color: 'var(--color-m365)',
    monthlyCostPerSeat: 30, licensedSeats: 1_000, activeUsers30d: 627, adoptionPct: 62.7,
    totalMonthlyCost: 30_000, inactiveSeats60d: 373, reclamationAnnual: 134_280, renewalDate: '2026-09-15',
    departments: [
      { dept: 'Engineering', licensed: 200, active: 168, adoptionPct: 84 },
      { dept: 'Product', licensed: 80, active: 62, adoptionPct: 77.5 },
      { dept: 'Sales', licensed: 150, active: 112, adoptionPct: 74.7 },
      { dept: 'Marketing', licensed: 100, active: 78, adoptionPct: 78 },
      { dept: 'Finance', licensed: 60, active: 45, adoptionPct: 75 },
      { dept: 'HR', licensed: 45, active: 12, adoptionPct: 26.7 },
      { dept: 'Legal', licensed: 60, active: 8, adoptionPct: 13.3 },
      { dept: 'Operations', licensed: 80, active: 19, adoptionPct: 23.8 },
      { dept: 'Customer Success', licensed: 125, active: 98, adoptionPct: 78.4 },
      { dept: 'IT', licensed: 100, active: 25, adoptionPct: 25 },
    ],
    features: [
      { feature: 'Teams Copilot', activeUsers: 420, interactions: 12_400 },
      { feature: 'Word Copilot', activeUsers: 380, interactions: 8_600 },
      { feature: 'Outlook Copilot', activeUsers: 350, interactions: 15_200 },
      { feature: 'Excel Copilot', activeUsers: 180, interactions: 3_400 },
      { feature: 'PowerPoint Copilot', activeUsers: 240, interactions: 4_800 },
    ],
  },
  {
    id: 'github-copilot', name: 'GitHub Copilot', product: 'GitHub Copilot', color: 'var(--color-github)',
    monthlyCostPerSeat: 19, licensedSeats: 600, activeUsers30d: 480, adoptionPct: 80,
    totalMonthlyCost: 11_400, inactiveSeats60d: 120, reclamationAnnual: 27_360, renewalDate: '2026-07-01',
    departments: [
      { dept: 'Engineering', licensed: 420, active: 380, adoptionPct: 90.5 },
      { dept: 'Data Science', licensed: 80, active: 52, adoptionPct: 65 },
      { dept: 'DevOps', licensed: 60, active: 32, adoptionPct: 53.3 },
      { dept: 'QA', licensed: 40, active: 16, adoptionPct: 40 },
    ],
    features: [
      { feature: 'Code Completions', activeUsers: 460, interactions: 142_000 },
      { feature: 'Chat', activeUsers: 320, interactions: 28_000 },
      { feature: 'PR Summaries', activeUsers: 180, interactions: 4_200 },
    ],
  },
  {
    id: 'salesforce-einstein', name: 'Salesforce Einstein', product: 'Einstein AI', color: 'var(--color-salesforce)',
    monthlyCostPerSeat: 50, licensedSeats: 160, activeUsers30d: 92, adoptionPct: 57.5,
    totalMonthlyCost: 8_000, inactiveSeats60d: 68, reclamationAnnual: 40_800, renewalDate: '2026-11-30',
    departments: [
      { dept: 'Sales', licensed: 80, active: 52, adoptionPct: 65 },
      { dept: 'Service', licensed: 50, active: 28, adoptionPct: 56 },
      { dept: 'Marketing', licensed: 30, active: 12, adoptionPct: 40 },
    ],
  },
  {
    id: 'atlassian-rovo', name: 'Atlassian Rovo', product: 'Rovo AI', color: 'var(--color-atlassian)',
    monthlyCostPerSeat: 12, licensedSeats: 250, activeUsers30d: 148, adoptionPct: 59.2,
    totalMonthlyCost: 3_000, inactiveSeats60d: 102, reclamationAnnual: 14_688, renewalDate: '2027-01-15',
    departments: [
      { dept: 'Engineering', licensed: 100, active: 72, adoptionPct: 72 },
      { dept: 'Product', licensed: 60, active: 38, adoptionPct: 63.3 },
      { dept: 'Operations', licensed: 50, active: 22, adoptionPct: 44 },
      { dept: 'HR', licensed: 40, active: 16, adoptionPct: 40 },
    ],
  },
]

export const SHADOW_AI_ALERTS = [
  { id: 'sha-1', vendor: 'Atlassian', feature: 'Rovo AI — 3 new workspaces', activatedBy: 'John Smith (Confluence Admin)', date: '2026-04-22', estMonthlyCost: 432, status: 'new' as const },
  { id: 'sha-2', vendor: 'Notion', feature: 'Notion AI — 18 seats', activatedBy: 'Sarah Chen (Team Lead)', date: '2026-04-18', estMonthlyCost: 180, status: 'new' as const },
  { id: 'sha-3', vendor: 'Grammarly', feature: 'Grammarly Business AI — 12 seats', activatedBy: 'Marketing Dept Admin', date: '2026-04-10', estMonthlyCost: 180, status: 'reviewed' as const },
]

export const SAAS_TREND = Array.from({ length: 24 }, (_, i) => ({
  date: `Apr ${i + 1}`,
  m365: 1000,
  github: 380,
  salesforce: 267,
  atlassian: 100,
}))
