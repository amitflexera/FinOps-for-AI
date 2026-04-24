import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Navigate, useLocation, useParams } from 'react-router-dom'
import {
  Home, Star, BarChart3, Cloud, DollarSign, Cpu, Zap,
  TrendingUp, AlertCircle, Settings, ChevronDown, ChevronRight,
  Bell, Search, HelpCircle, Sparkles, Database, Globe, Eye, Wallet,
  Lightbulb, LayoutDashboard, Link2, FileBarChart
} from 'lucide-react'

// ─── Screen imports ───────────────────────────────────────────────────────────
import { UnifiedOverview }                                              from './screens/UnifiedOverview'
import { PlatformsOverview, ProviderDetailScreen, ModelComparisonScreen } from './screens/platforms/index'
import { PublicCloudsOverview, GPUInstancesScreen, SageMakerScreen, BedrockScreen } from './screens/public-clouds/index'
import { DataCloudsOverview, DatabricksScreen, SnowflakeScreen }        from './screens/data-clouds/index'
import { SaaSOverview, SaaSVendorDetail, AdoptionScreen, ShadowAIScreen } from './screens/saas/index'
import { ObservabilityOverview, DatadogScreen, DynatraceScreen, LogVolumeScreen, MetricCardinalityScreen, DPSBurnRateScreen, ServiceAttributionScreen } from './screens/observability/index'
import { BudgetList, BudgetDetail }                                     from './screens/budgets/index'
import { UnifiedRecommendations }                                       from './screens/recommendations/index'
import { CostChainExplorer, ExecutiveSummary }                          from './screens/unified/index'

// ─── Nav item types ───────────────────────────────────────────────────────────
interface NavItem {
  id: string
  label: string
  icon?: React.ReactNode
  path?: string
  children?: NavItem[]
  badge?: { label: string; variant: 'new' | 'beta' | 'count' }
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home',      label: 'Home',      icon: <Home size={16} />,       path: '/home' },
  { id: 'favorites', label: 'Favorites', icon: <Star size={16} />,       path: '/favorites' },
  {
    id: 'cloud-costs', label: 'Cloud Costs', icon: <Cloud size={16} />,
    children: [
      { id: 'cloud-overview', label: 'Overview',           path: '/cloud/overview' },
      { id: 'cloud-explorer', label: 'Cost Explorer',      path: '/cloud/explorer' },
      { id: 'cloud-budgets',  label: 'Budgets',            path: '/cloud/budgets' },
    ]
  },
  {
    id: 'commitment', label: 'Commitment Mgmt', icon: <TrendingUp size={16} />,
    children: [
      { id: 'commit-dash', label: 'Dashboard', path: '/commitment/dashboard' },
      { id: 'commit-ri',   label: 'Reserved Instances', path: '/commitment/ri' },
    ]
  },
  // ── AI Spend Management (multi-domain) ───────────────────────────────────
  {
    id: 'ai-spend', label: 'AI Spend Management',
    icon: <Sparkles size={16} />,
    badge: { label: 'NEW', variant: 'new' },
    children: [
      { id: 'ai-overview',  label: 'Overview',           path: '/ai-costs',                    icon: <LayoutDashboard size={14} /> },
      {
        id: 'ai-clouds', label: 'Public Clouds',
        icon: <Cloud size={14} />,
        children: [
          { id: 'ai-clouds-ov',  label: 'Overview',        path: '/ai-costs/public-clouds' },
          { id: 'ai-gpu',        label: 'GPU Instances',   path: '/ai-costs/public-clouds/gpu' },
          { id: 'ai-sagemaker',  label: 'SageMaker',       path: '/ai-costs/public-clouds/sagemaker' },
          { id: 'ai-bedrock',    label: 'Bedrock',         path: '/ai-costs/public-clouds/bedrock' },
        ]
      },
      {
        id: 'ai-platforms', label: 'AI Platforms',
        icon: <Zap size={14} />,
        children: [
          { id: 'ai-plat-ov',    label: 'Overview',         path: '/ai-costs/platforms' },
          { id: 'ai-plat-comp',  label: 'Model Comparison', path: '/ai-costs/platforms/compare' },
        ]
      },
      {
        id: 'ai-data', label: 'Data Clouds',
        icon: <Database size={14} />,
        children: [
          { id: 'ai-data-ov',    label: 'Overview',      path: '/ai-costs/data-clouds' },
          { id: 'ai-databricks', label: 'Databricks',    path: '/ai-costs/data-clouds/databricks' },
          { id: 'ai-snowflake',  label: 'Snowflake',     path: '/ai-costs/data-clouds/snowflake' },
        ]
      },
      {
        id: 'ai-saas', label: 'SaaS AI Tools',
        icon: <Globe size={14} />,
        children: [
          { id: 'ai-saas-ov',    label: 'Overview',      path: '/ai-costs/saas' },
          { id: 'ai-adoption',   label: 'Adoption',      path: '/ai-costs/saas/adoption' },
          { id: 'ai-shadow',     label: 'Shadow AI',     path: '/ai-costs/saas/shadow' },
        ]
      },
      {
        id: 'ai-obs', label: 'Observability',
        icon: <Eye size={14} />,
        children: [
          { id: 'ai-obs-ov',     label: 'Overview',       path: '/ai-costs/observability' },
          { id: 'ai-datadog',    label: 'Datadog',        path: '/ai-costs/observability/datadog' },
          { id: 'ai-dynatrace',  label: 'Dynatrace',     path: '/ai-costs/observability/dynatrace' },
          { id: 'ai-logs',       label: 'Log Volume',     path: '/ai-costs/observability/logs' },
          { id: 'ai-metrics',    label: 'Metric Cardinality', path: '/ai-costs/observability/metrics' },
          { id: 'ai-services',   label: 'Service Attribution', path: '/ai-costs/observability/services' },
        ]
      },
      { id: 'ai-budgets',   label: 'Budgets',            path: '/budgets/ai',                  icon: <Wallet size={14} /> },
      { id: 'ai-recs',      label: 'Recommendations',    path: '/recommendations',             icon: <Lightbulb size={14} /> },
      { id: 'ai-chains',    label: 'Cost Chains',        path: '/ai-costs/chains',             icon: <Link2 size={14} /> },
      { id: 'ai-exec',      label: 'Executive Summary',  path: '/ai-costs/executive',          icon: <FileBarChart size={14} /> },
    ]
  },
  {
    id: 'analytics', label: 'Analytics', icon: <BarChart3 size={16} />,
    children: [
      { id: 'analytics-dash', label: 'Dashboard', path: '/analytics/dashboard' },
    ]
  },
]

// ─── Sidebar nav item ─────────────────────────────────────────────────────────
function SideNavItem({ item, depth = 0 }: { item: NavItem; depth?: number }) {
  const location = useLocation()
  const hasChildren = (item.children?.length ?? 0) > 0
  const isAiSection = item.id === 'ai-spend'

  // auto-expand AI section if any child is active
  const isChildActive = item.children?.some(c => location.pathname.startsWith(c.path ?? '__'))
  const [open, setOpen] = useState(isAiSection || !!isChildActive)

  if (!hasChildren && item.path) {
    return (
      <NavLink
        to={item.path}
        style={({ isActive }) => ({
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: depth === 0 ? '9px 16px' : '7px 16px 7px 36px',
          fontSize: depth === 0 ? '13px' : '12.5px',
          fontWeight: isActive ? 600 : 400,
          color: isActive ? 'var(--nav-text-active)' : 'var(--nav-text)',
          background: isActive ? 'var(--nav-item-active)' : 'transparent',
          borderRadius: '4px',
          transition: 'all 0.12s',
          cursor: 'pointer',
          textDecoration: 'none',
          lineHeight: '1.3',
        })}
        onMouseEnter={e => { if (!e.currentTarget.classList.contains('active')) (e.currentTarget as HTMLAnchorElement).style.background = 'var(--nav-item-hover)' }}
        onMouseLeave={e => { if (!e.currentTarget.classList.contains('active')) (e.currentTarget as HTMLAnchorElement).style.background = 'transparent' }}
      >
        {item.icon && <span style={{ opacity: 0.75, flexShrink: 0 }}>{item.icon}</span>}
        <span className="truncate">{item.label}</span>
      </NavLink>
    )
  }

  return (
    <div>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '8px',
          padding: '9px 16px', background: 'transparent', color: isAiSection ? 'var(--nav-text-active)' : 'var(--nav-text)',
          fontSize: '13px', fontWeight: isAiSection ? 600 : 400,
          borderRadius: '4px', transition: 'all 0.12s', cursor: 'pointer',
        }}
        onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = 'var(--nav-item-hover)')}
        onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = 'transparent')}
      >
        {item.icon && (
          <span style={{ opacity: isAiSection ? 1 : 0.75, color: isAiSection ? '#7DD3FA' : undefined, flexShrink: 0 }}>
            {item.icon}
          </span>
        )}
        <span className="truncate" style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
        {item.badge && (
          <span style={{
            fontSize: '9px', fontWeight: 700, letterSpacing: '0.06em',
            padding: '1px 5px', borderRadius: 'var(--radius-full)',
            background: isAiSection ? '#7DD3FA' : 'var(--blue40)',
            color: isAiSection ? 'var(--navy90)' : '#fff', flexShrink: 0
          }}>{item.badge.label}</span>
        )}
        <span style={{ color: 'var(--nav-text)', flexShrink: 0, opacity: 0.6 }}>
          {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
        </span>
      </button>
      {open && (
        <div style={{ paddingBottom: '4px' }}>
          {item.children!.map(child => (
            <SideNavItem key={child.id} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Top bar ──────────────────────────────────────────────────────────────────
function TopBar() {
  return (
    <header style={{
      height: 'var(--topbar-height)', background: 'var(--navy80)',
      display: 'flex', alignItems: 'center', padding: '0 20px',
      gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)',
      position: 'sticky', top: 0, zIndex: 200, flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        <div style={{
          width: 28, height: 28, background: 'var(--blue55)',
          borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <span style={{ color: '#fff', fontSize: '13px', fontWeight: 800 }}>F</span>
        </div>
        <span style={{ color: '#fff', fontSize: '14px', fontWeight: 700, letterSpacing: '-0.01em' }}>
          Flexera One
        </span>
      </div>

      {/* Org selector */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 10px',
        background: 'rgba(255,255,255,0.08)', borderRadius: 'var(--radius-md)',
        cursor: 'pointer', marginLeft: '8px'
      }}>
        <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12.5px' }}>Flexera Corp</span>
        <ChevronDown size={13} color="rgba(255,255,255,0.5)" />
      </div>

      <div style={{ flex: 1 }} />

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        background: 'rgba(255,255,255,0.08)', borderRadius: 'var(--radius-md)',
        padding: '6px 12px', minWidth: 200, cursor: 'text'
      }}>
        <Search size={14} color="rgba(255,255,255,0.4)" />
        <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12.5px' }}>Search…</span>
      </div>

      {/* Action icons */}
      {[Bell, HelpCircle].map((Icon, i) => (
        <button key={i} style={{
          width: 32, height: 32, background: 'transparent',
          borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'rgba(255,255,255,0.6)', transition: 'background 0.1s'
        }}>
          <Icon size={16} />
        </button>
      ))}

      {/* Avatar */}
      <div style={{
        width: 30, height: 30, borderRadius: '50%',
        background: 'linear-gradient(135deg, var(--blue50), var(--blue40))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', flexShrink: 0
      }}>
        <span style={{ color: '#fff', fontSize: '11px', fontWeight: 600 }}>AA</span>
      </div>
    </header>
  )
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar() {
  return (
    <nav style={{
      width: 'var(--nav-width)', background: 'var(--nav-bg)',
      display: 'flex', flexDirection: 'column', flexShrink: 0,
      borderRight: '1px solid rgba(255,255,255,0.06)',
      overflowY: 'auto', overflowX: 'hidden',
    }}>
      {/* Section: Main */}
      <div style={{ padding: '12px 8px 4px' }}>
        {NAV_ITEMS.slice(0, 2).map(item => (
          <SideNavItem key={item.id} item={item} />
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '4px 12px' }} />

      {/* Section: Products */}
      <div style={{ padding: '4px 8px' }}>
        <span style={{
          fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.3)', padding: '8px 8px 4px', display: 'block'
        }}>Products</span>
        {NAV_ITEMS.slice(2).map(item => (
          <SideNavItem key={item.id} item={item} />
        ))}
      </div>

      <div style={{ flex: 1 }} />

      {/* Bottom settings */}
      <div style={{ padding: '8px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <NavLink to="/settings" style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '8px', color: 'var(--nav-text)', fontSize: '13px', borderRadius: '4px',
          textDecoration: 'none'
        }}>
          <Settings size={15} style={{ opacity: 0.6 }} />
          <span>Settings</span>
        </NavLink>
      </div>
    </nav>
  )
}

// ─── Breadcrumb ───────────────────────────────────────────────────────────────
export function Breadcrumb({ crumbs }: { crumbs: { label: string; path?: string }[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
      {crumbs.map((c, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight size={12} color="var(--gray40)" />}
          {c.path ? (
            <NavLink to={c.path} style={{ color: 'var(--blue55)', fontSize: '12.5px', textDecoration: 'none' }}
              onMouseEnter={e => ((e.target as HTMLElement).style.textDecoration = 'underline')}
              onMouseLeave={e => ((e.target as HTMLElement).style.textDecoration = 'none')}
            >{c.label}</NavLink>
          ) : (
            <span style={{ color: 'var(--gray60)', fontSize: '12.5px' }}>{c.label}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

// ─── Placeholder screen (for non-AI routes) ───────────────────────────────────
function PlaceholderScreen({ title }: { title: string }) {
  return (
    <div style={{ padding: 'var(--space-lg)', color: 'var(--gray60)' }}>
      <h2 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 8 }}>{title}</h2>
      <p>This section is outside the AI Spend Management prototype scope.</p>
    </div>
  )
}

// ─── Param wrappers ───────────────────────────────────────────────────────────
function ProviderDetailWrapper() {
  const { providerId } = useParams()
  return <ProviderDetailScreen providerId={providerId ?? 'azure-openai'} />
}
function SaaSVendorDetailWrapper() {
  const { vendorId } = useParams()
  return <SaaSVendorDetail vendorId={vendorId ?? 'm365-copilot'} />
}
function BudgetDetailWrapper() {
  const { budgetId } = useParams()
  return <BudgetDetail budgetId={budgetId ?? 'b1'} />
}

// ─── App shell ────────────────────────────────────────────────────────────────
function AppShell() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-lg)' }}>
          <Routes>
            <Route path="/"                                   element={<Navigate to="/ai-costs" replace />} />
            {/* ── Unified Overview ── */}
            <Route path="/ai-costs"                           element={<UnifiedOverview />} />
            <Route path="/ai-costs/chains"                    element={<CostChainExplorer />} />
            <Route path="/ai-costs/executive"                 element={<ExecutiveSummary />} />
            {/* ── Public Clouds ── */}
            <Route path="/ai-costs/public-clouds"             element={<PublicCloudsOverview />} />
            <Route path="/ai-costs/public-clouds/gpu"         element={<GPUInstancesScreen />} />
            <Route path="/ai-costs/public-clouds/sagemaker"   element={<SageMakerScreen />} />
            <Route path="/ai-costs/public-clouds/bedrock"     element={<BedrockScreen />} />
            {/* ── AI Platforms ── */}
            <Route path="/ai-costs/platforms"                 element={<PlatformsOverview />} />
            <Route path="/ai-costs/platforms/compare"         element={<ModelComparisonScreen />} />
            <Route path="/ai-costs/platforms/:providerId"     element={<ProviderDetailWrapper />} />
            {/* ── Data Clouds ── */}
            <Route path="/ai-costs/data-clouds"               element={<DataCloudsOverview />} />
            <Route path="/ai-costs/data-clouds/databricks"    element={<DatabricksScreen />} />
            <Route path="/ai-costs/data-clouds/snowflake"     element={<SnowflakeScreen />} />
            {/* ── SaaS AI Tools ── */}
            <Route path="/ai-costs/saas"                      element={<SaaSOverview />} />
            <Route path="/ai-costs/saas/adoption"             element={<AdoptionScreen />} />
            <Route path="/ai-costs/saas/shadow"               element={<ShadowAIScreen />} />
            <Route path="/ai-costs/saas/:vendorId"            element={<SaaSVendorDetailWrapper />} />
            {/* ── Observability ── */}
            <Route path="/ai-costs/observability"             element={<ObservabilityOverview />} />
            <Route path="/ai-costs/observability/datadog"     element={<DatadogScreen />} />
            <Route path="/ai-costs/observability/dynatrace"   element={<DynatraceScreen />} />
            <Route path="/ai-costs/observability/dps"         element={<DPSBurnRateScreen />} />
            <Route path="/ai-costs/observability/logs"        element={<LogVolumeScreen />} />
            <Route path="/ai-costs/observability/metrics"     element={<MetricCardinalityScreen />} />
            <Route path="/ai-costs/observability/services"    element={<ServiceAttributionScreen />} />
            {/* ── Budgets & Recommendations ── */}
            <Route path="/budgets/ai"                         element={<BudgetList />} />
            <Route path="/budgets/ai/:budgetId"               element={<BudgetDetailWrapper />} />
            <Route path="/recommendations"                    element={<UnifiedRecommendations />} />
            {/* ── Placeholder routes ── */}
            <Route path="/home"                               element={<PlaceholderScreen title="Home" />} />
            <Route path="/favorites"                          element={<PlaceholderScreen title="Favorites" />} />
            <Route path="*"                                   element={<Navigate to="/ai-costs" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  const base = import.meta.env.BASE_URL
  return (
    <BrowserRouter basename={base}>
      <AppShell />
    </BrowserRouter>
  )
}
