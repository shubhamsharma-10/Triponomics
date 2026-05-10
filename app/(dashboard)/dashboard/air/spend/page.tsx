"use client"

import { Plane, Calendar, Building2, Users, Download } from "lucide-react"
import { PageHeader }        from "@/components/layout/PageHeader"
import { KPICard }           from "@/components/data-display/KPICard"
import { ChartWrapper }      from "@/components/charts/ChartWrapper"
import { AreaSpendChart }    from "@/components/charts/AreaSpendChart"
import { DualLineChart }     from "@/components/charts/DualLineChart"
import { StackedAreaChart }  from "@/components/charts/StackedAreaChart"
import { RoutingTrendChart } from "@/components/charts/RoutingTrendChart"
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart"
import { useAirSpend }       from "@/hooks/useAirAnalytics"
import type { FSCLCCPoint, CorpRetailPoint, RoutingTypeSummary, CabinClassItem, TravelAgentItem } from "@/types/analytics"

// ─── Filter bar stub ──────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Segment",       icon: Plane     },
    { label: "Business Unit", icon: Building2 },
    { label: "Cabin Class",   icon: Users     },
  ]
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {filters.map((f) => (
        <button
          key={f.label}
          type="button"
          className="flex items-center gap-1.5 text-xs font-medium text-sage-mid bg-white border border-sage-border rounded-xl px-3 py-2 hover:border-forest hover:text-forest transition-colors"
        >
          <f.icon size={13} />
          {f.label}
        </button>
      ))}
    </div>
  )
}

// ─── Section C right: Cabin Class ─────────────────────────────────────────────

function CabinClassPanel({ data }: { data: CabinClassItem[] }) {
  const maxSpend = Math.max(...data.map(d => d.spend))
  // Derive callout from data — Business class is index 1
  const business = data.find(d => d.name === 'Business')
  return (
    <div className="flex flex-col gap-3">
      {business && (
        <div className="bg-sage rounded-xl p-3 text-xs text-sage-mid font-medium">
          Business class = {business.ticketPct.toFixed(1)}% of tickets but {business.spendPct.toFixed(0)}% of spend
        </div>
      )}
      {data.map((item) => (
        <div key={item.name} className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-forest">{item.name}</span>
            <div className="flex items-center gap-3 text-sage-mid">
              <span className="font-mono">{item.tickets.toLocaleString('en-IN')} tkts</span>
              <span className="font-mono font-semibold text-forest">₹{item.spend.toFixed(1)}Cr</span>
              <span className="text-sage-muted w-7 text-right">{item.spendPct.toFixed(0)}%</span>
            </div>
          </div>
          <div className="h-2 rounded-full bg-sage-border overflow-hidden">
            <div
              className="h-full rounded-full bg-forest transition-all duration-500"
              style={{ width: `${(item.spend / maxSpend) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Section D: FSC/LCC KPI callouts — derived from data ─────────────────────

function FscLccCallouts({ data }: { data: FSCLCCPoint[] }) {
  const fscTotal = data.reduce((s, d) => s + d.fsc, 0)
  const lccTotal = data.reduce((s, d) => s + d.lcc, 0)
  const total    = fscTotal + lccTotal
  const fscPct   = Math.round((fscTotal / total) * 100)
  const lccPct   = 100 - fscPct
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-forest inline-block" />
        <span className="text-xs text-sage-mid">
          FSC <span className="font-semibold text-forest">{fscPct}%</span>
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-parrot inline-block" />
        <span className="text-xs text-sage-mid">
          LCC <span className="font-semibold text-forest">{lccPct}%</span>
        </span>
      </div>
      <span className="ml-auto text-xs text-sage-muted">Ticket count by month</span>
    </div>
  )
}

// ─── Section D: Corp/Retail callouts — derived from data ──────────────────────

function CorpRetailCallouts({ data }: { data: CorpRetailPoint[] }) {
  const corpTotal   = data.reduce((s, d) => s + d.corp, 0)
  const retailTotal = data.reduce((s, d) => s + d.retail, 0)
  const total       = corpTotal + retailTotal
  const corpPct     = Math.round((corpTotal / total) * 100)
  const retailPct   = 100 - corpPct
  return (
    <div className="flex items-center gap-4">
      <span className="text-xs text-sage-mid">
        Corp <span className="font-semibold text-forest">{corpPct}%</span>
      </span>
      <span className="text-xs text-sage-mid">
        Retail <span className="font-semibold text-danger">{retailPct}%</span>
      </span>
      <span className="ml-auto text-xs font-medium text-amber-600 bg-amber-50 rounded-full px-2 py-0.5">
        Target: 85% Corp
      </span>
    </div>
  )
}

// ─── Section E left: Routing Type KPI cards — derived from data ───────────────

function RoutingTypeCards({ summary }: { summary: RoutingTypeSummary }) {
  return (
    <div className="grid grid-cols-2 gap-3 mb-4">
      <div className="bg-sage rounded-2xl p-4 text-center">
        <p className="text-xs text-sage-muted uppercase tracking-wide mb-1">One-Way</p>
        <p className="text-2xl font-bold font-display text-forest">
          {summary.oneWay.toLocaleString('en-IN')}
        </p>
        <span className="text-xs font-medium mt-1 bg-parrot text-forest rounded-full px-2 py-0.5 inline-block">
          {summary.oneWayPct}%
        </span>
      </div>
      <div className="bg-sage rounded-2xl p-4 text-center">
        <p className="text-xs text-sage-muted uppercase tracking-wide mb-1">Round-Trip</p>
        <p className="text-2xl font-bold font-display text-forest">
          {summary.roundTrip.toLocaleString('en-IN')}
        </p>
        <span className="text-xs font-medium mt-1 bg-sage-border text-sage-mid rounded-full px-2 py-0.5 inline-block">
          {summary.roundTripPct}%
        </span>
      </div>
    </div>
  )
}

// ─── Section E right: Travel Agents — derived from data ──────────────────────

function TravelAgentPanel({ data }: { data: TravelAgentItem[] }) {
  const maxTickets = Math.max(...data.map(d => d.tickets))
  return (
    <div className="flex flex-col gap-4">
      {data.map((agent) => (
        <div key={agent.name} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-forest">{agent.name}</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-sage-mid font-mono">
                {agent.tickets.toLocaleString('en-IN')} tickets
              </span>
              <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${
                agent.corpPct >= 80
                  ? 'bg-parrot text-forest'
                  : agent.corpPct >= 70
                  ? 'bg-warning/20 text-forest'
                  : 'bg-danger-subtle text-danger-text'
              }`}>
                {agent.corpPct}% corp
              </span>
            </div>
          </div>
          <div className="h-2 rounded-full bg-sage-border overflow-hidden">
            <div
              className="h-full rounded-full bg-forest transition-all duration-500"
              style={{ width: `${(agent.tickets / maxTickets) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Page-level export button ─────────────────────────────────────────────────

function ExportButton() {
  return (
    <button
      type="button"
      className="flex items-center gap-2 text-sm font-medium text-sage-mid bg-white border border-sage-border rounded-xl px-4 py-2 hover:border-forest hover:text-forest transition-colors shadow-card"
    >
      <Download size={14} />
      Export Air Analytics
    </button>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AirSpendPage() {
  const {
    kpis, monthlyTrend, byBU, byCabin,
    fscLcc, corpRetail, routingType, travelAgents,
  } = useAirSpend()

  const buChartData = byBU.map(d => ({
    name:  d.name,
    value: d.spend,
    pct:   d.pctOfTotal,
  }))

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* Header + Export */}
      <PageHeader
        title="Air Spend Overview"
        breadcrumb={['Air Analytics', 'Spend Overview']}
        action={<ExportButton />}
      />

      {/* Filters */}
      <FilterBar />

      {/* ── Section A: KPI Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* ── Section B: Monthly Spend Trend ── */}
      <ChartWrapper
        title="Monthly Air Spend Trend"
        subtitle="Domestic vs International · dashed line = prior year"
      >
        <AreaSpendChart data={monthlyTrend} />
      </ChartWrapper>

      {/* ── Section C: BU Spend + Cabin Class ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="Spend by Business Unit" subtitle="Top 9 BUs · ₹Cr">
          <HorizontalBarChart
            data={buChartData}
            valueFormatter={(v) => `₹${v.toFixed(1)}Cr`}
            height={300}
          />
        </ChartWrapper>

        <ChartWrapper title="Spend by Cabin Class" subtitle="Ticket count · spend · % of total">
          <CabinClassPanel data={byCabin} />
        </ChartWrapper>
      </div>

      {/* ── Section D: FSC/LCC + Corp/Retail ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="FSC vs LCC Monthly Trend" subtitle="Ticket count by carrier type">
          <FscLccCallouts data={fscLcc} />
          <div className="mt-3">
            <DualLineChart data={fscLcc} />
          </div>
        </ChartWrapper>

        <ChartWrapper title="Corp vs Retail Fare Trend" subtitle="Spend by fare category · ₹Cr stacked">
          <CorpRetailCallouts data={corpRetail} />
          <div className="mt-3">
            <StackedAreaChart data={corpRetail} />
          </div>
        </ChartWrapper>
      </div>

      {/* ── Section E: Routing Type + Travel Agent ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="Routing Type Split" subtitle="One-Way vs Round-Trip · monthly trend">
          <RoutingTypeCards summary={routingType} />
          <RoutingTrendChart data={routingType.trend} />
        </ChartWrapper>

        <ChartWrapper title="Travel Agent Breakdown" subtitle="Ticket volume · corp fare compliance %">
          <TravelAgentPanel data={travelAgents} />
        </ChartWrapper>
      </div>

    </div>
  )
}
