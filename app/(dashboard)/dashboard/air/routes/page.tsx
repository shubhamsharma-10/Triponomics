"use client"

import { useState, useMemo } from "react"
import dynamic from "next/dynamic"
import { Plane, Calendar, Building2, Download, ArrowUpDown, ChevronUp, ChevronDown } from "lucide-react"
import { PageHeader }          from "@/components/layout/PageHeader"
import { KPICard }             from "@/components/data-display/KPICard"
import { ChartWrapper }        from "@/components/charts/ChartWrapper"
import { HorizontalBarChart }  from "@/components/charts/HorizontalBarChart"
import { GroupedBarChart }     from "@/components/charts/GroupedBarChart"
import { ATPHeatmap }          from "@/components/charts/ATPHeatmap"
import { useAirRoutes }        from "@/hooks/useAirAnalytics"
import type { RouteDetail }    from "@/types/analytics"

// Dynamic import prevents Leaflet from running on the server (it needs window/document)
const RouteMapLeaflet = dynamic(
  () => import("@/components/charts/RouteMapLeaflet").then(m => ({ default: m.RouteMapLeaflet })),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-xl bg-sage border border-sage-border flex items-center justify-center" style={{ height: 440 }}>
        <span className="text-sage-mid text-sm">Loading map…</span>
      </div>
    ),
  }
)

// ─── Filter bar stub ──────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Segment",       icon: Plane     },
    { label: "Business Unit", icon: Building2 },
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

// ─── Export button ────────────────────────────────────────────────────────────

function ExportButton() {
  return (
    <button
      type="button"
      className="flex items-center gap-2 text-sm font-medium text-sage-mid bg-white border border-sage-border rounded-xl px-4 py-2 hover:border-forest hover:text-forest transition-colors shadow-card"
    >
      <Download size={14} />
      Export Route Data
    </button>
  )
}

// ─── Segment badge ────────────────────────────────────────────────────────────

function SegmentBadge({ segment }: { segment: 'DOM' | 'INT' }) {
  return (
    <span className={`inline-flex items-center text-xs font-semibold rounded-full px-2 py-0.5 ${
      segment === 'DOM'
        ? 'bg-parrot text-forest'
        : 'bg-sage-border text-sage-mid'
    }`}>
      {segment}
    </span>
  )
}

// ─── Corp% badge ──────────────────────────────────────────────────────────────

function CorpBadge({ pct }: { pct: number }) {
  return (
    <span className={`inline-flex items-center text-xs font-semibold rounded-full px-2 py-0.5 ${
      pct >= 80 ? 'bg-parrot text-forest'
      : pct >= 70 ? 'bg-warning/20 text-forest'
      : 'bg-danger-subtle text-danger-text'
    }`}>
      {pct}%
    </span>
  )
}

// ─── Sort icon ────────────────────────────────────────────────────────────────

function SortIcon({ active, dir }: { active: boolean; dir: 'asc' | 'desc' }) {
  if (!active) return <ArrowUpDown size={11} className="text-sage-muted opacity-50" />
  return dir === 'asc'
    ? <ChevronUp size={11} className="text-forest" />
    : <ChevronDown size={11} className="text-forest" />
}

// ─── Route Detail Table ───────────────────────────────────────────────────────

type SortKey = keyof Pick<RouteDetail, 'trips' | 'totalSpendCr' | 'avgATP' | 'corpPct' | 'avgAdvanceDays'>

const COLUMNS: Array<{
  key:      string
  label:    string
  sortKey?: SortKey
  align?:   'left' | 'right'
}> = [
  { key: 'route',          label: 'Route',         align: 'left'  },
  { key: 'segment',        label: 'Segment',        align: 'left'  },
  { key: 'trips',          label: 'Trips',          sortKey: 'trips',          align: 'right' },
  { key: 'totalSpendCr',   label: 'Spend (₹Cr)',    sortKey: 'totalSpendCr',   align: 'right' },
  { key: 'avgATP',         label: 'Avg ATP',        sortKey: 'avgATP',         align: 'right' },
  { key: 'corpPct',        label: 'Corp %',         sortKey: 'corpPct',        align: 'right' },
  { key: 'avgAdvanceDays', label: 'Adv Days',       sortKey: 'avgAdvanceDays', align: 'right' },
  { key: 'topAirline',     label: 'Top Airline',    align: 'left'  },
]

function RouteDetailTable({ data }: { data: RouteDetail[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('trips')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const sorted = useMemo(
    () => [...data].sort((a, b) => (a[sortKey] - b[sortKey]) * (sortDir === 'asc' ? 1 : -1)),
    [data, sortKey, sortDir]
  )

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-sage-border">
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={`pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide whitespace-nowrap px-2 first:pl-0 last:pr-0 ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                } ${col.sortKey ? 'cursor-pointer hover:text-forest select-none' : ''}`}
                onClick={() => col.sortKey && handleSort(col.sortKey)}
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {col.sortKey && (
                    <SortIcon active={sortKey === col.sortKey} dir={sortDir} />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr
              key={row.route}
              className="border-b border-sage-border/50 hover:bg-sage/50 transition-colors"
            >
              <td className="py-3 px-2 pl-0 font-medium text-forest whitespace-nowrap">{row.route}</td>
              <td className="py-3 px-2"><SegmentBadge segment={row.segment} /></td>
              <td className="py-3 px-2 text-right font-mono">{row.trips.toLocaleString('en-IN')}</td>
              <td className="py-3 px-2 text-right font-mono font-semibold text-forest">₹{row.totalSpendCr.toFixed(1)}</td>
              <td className="py-3 px-2 text-right font-mono">₹{row.avgATP.toLocaleString('en-IN')}</td>
              <td className="py-3 px-2 text-right"><CorpBadge pct={row.corpPct} /></td>
              <td className="py-3 px-2 text-right text-sage-mid">{row.avgAdvanceDays.toFixed(1)}d</td>
              <td className="py-3 px-2 pr-0 text-sage-mid whitespace-nowrap">{row.topAirline}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AirRoutesPage() {
  const {
    kpis, routeDetails, routeArcs, atpHeatmap,
    topRoutesBySpend, domIntMonthly,
  } = useAirRoutes()

  const topRoutesChartData = topRoutesBySpend.map(r => ({
    name:  r.route,
    value: r.spend,
    pct:   r.pct,
  }))

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* Header + Export */}
      <PageHeader
        title="Route Intelligence"
        breadcrumb={['Air Analytics', 'Route Intelligence']}
        action={<ExportButton />}
      />

      {/* Filters */}
      <FilterBar />

      {/* ── Section A: KPI Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* ── Section B: Route Network Map ── */}
      <ChartWrapper
        title="Route Traffic Network"
        subtitle="Arc thickness proportional to trip volume · hover arc for details · scroll to zoom"
      >
        <RouteMapLeaflet arcs={routeArcs} />
      </ChartWrapper>

      {/* ── Section C: Route Detail Table ── */}
      <ChartWrapper
        title="Route Detail"
        subtitle="15 routes · click column headers to sort"
      >
        <RouteDetailTable data={routeDetails} />
      </ChartWrapper>

      {/* ── Section D: ATP Heatmap ── */}
      <ChartWrapper
        title="Avg Ticket Price by O&D Pair"
        subtitle="ATP in ₹ · hover cell for exact value · green = low cost · red = premium"
      >
        <ATPHeatmap data={atpHeatmap} />
      </ChartWrapper>

      {/* ── Section E: Top Routes by Spend + DOM vs INT Monthly ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="Top Routes by Spend" subtitle="Top 10 routes · ₹Cr">
          <HorizontalBarChart
            data={topRoutesChartData}
            valueFormatter={(v) => `₹${v.toFixed(1)}Cr`}
            height={300}
          />
        </ChartWrapper>

        <ChartWrapper title="Domestic vs International Monthly" subtitle="Trip count by month">
          <GroupedBarChart data={domIntMonthly} />
        </ChartWrapper>
      </div>

    </div>
  )
}
