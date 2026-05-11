"use client"

import { useState, useMemo }        from "react"
import { Users, Calendar, Building2, Download, ArrowUpDown, ChevronUp, ChevronDown } from "lucide-react"
import { PageHeader }               from "@/components/layout/PageHeader"
import { KPICard }                  from "@/components/data-display/KPICard"
import { ChartWrapper }             from "@/components/charts/ChartWrapper"
import { ParetoChart }              from "@/components/charts/ParetoChart"
import { FrequencyHistogram }       from "@/components/charts/FrequencyHistogram"
import { ComplianceScatterChart }   from "@/components/charts/ComplianceScatterChart"
import { APHistogramChart }         from "@/components/charts/APHistogramChart"
import { useAirTraveller }          from "@/hooks/useAirAnalytics"
import type { TravellerRow, NonCompliantTraveller } from "@/types/analytics"

// ─── Filter bar ────────────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Business Unit", icon: Building2 },
    { label: "Traveller",     icon: Users     },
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
      Export Traveller Data
    </button>
  )
}

// ─── Compliance badge ──────────────────────────────────────────────────────────

function CorpBadge({ pct }: { pct: number }) {
  return (
    <span className={`inline-flex items-center text-xs font-semibold rounded-full px-2 py-0.5 ${
      pct >= 85 ? 'bg-parrot text-forest'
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

// ─── Top Travellers Table ─────────────────────────────────────────────────────

type SortKey = keyof Pick<TravellerRow, 'totalTrips' | 'totalSpendCr' | 'avgATP' | 'corpFarePct' | 'avgAdvanceDays'>

const COLUMNS: Array<{
  key:      string
  label:    string
  sortKey?: SortKey
  align?:   'left' | 'right'
}> = [
  { key: 'rank',           label: '#',            align: 'left'  },
  { key: 'name',           label: 'Traveller',    align: 'left'  },
  { key: 'bu',             label: 'BU',           align: 'left'  },
  { key: 'buFunction',     label: 'Function',     align: 'left'  },
  { key: 'totalTrips',     label: 'Trips',        sortKey: 'totalTrips',     align: 'right' },
  { key: 'totalSpendCr',   label: 'Spend (₹Cr)',  sortKey: 'totalSpendCr',   align: 'right' },
  { key: 'avgATP',         label: 'Avg ATP',      sortKey: 'avgATP',         align: 'right' },
  { key: 'domInt',         label: 'DOM / INT',    align: 'right' },
  { key: 'corpFarePct',    label: 'Corp %',       sortKey: 'corpFarePct',    align: 'right' },
  { key: 'avgAdvanceDays', label: 'Adv Days',     sortKey: 'avgAdvanceDays', align: 'right' },
]

function TravellerTable({ data }: { data: TravellerRow[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('totalSpendCr')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [search,  setSearch]  = useState('')

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return [...data]
      .filter(r => !q || r.name.toLowerCase().includes(q) || r.bu.toLowerCase().includes(q))
      .sort((a, b) => (a[sortKey] - b[sortKey]) * (sortDir === 'asc' ? 1 : -1))
  }, [data, search, sortKey, sortDir])

  return (
    <div className="flex flex-col gap-3">
      {/* Search */}
      <input
        type="text"
        placeholder="Search by traveller name or BU…"
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full max-w-sm px-3 py-2 text-xs rounded-xl border border-sage-border bg-sage outline-none focus:border-forest transition-colors font-body text-forest"
      />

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
                    {col.sortKey && <SortIcon active={sortKey === col.sortKey} dir={sortDir} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr
                key={row.rank}
                className="border-b border-sage-border/50 hover:bg-sage/50 transition-colors"
              >
                <td className="py-3 px-2 pl-0 text-xs text-sage-muted font-mono">{row.rank}</td>
                <td className="py-3 px-2 font-medium text-forest whitespace-nowrap">{row.name}</td>
                <td className="py-3 px-2 text-xs text-sage-mid whitespace-nowrap">{row.bu}</td>
                <td className="py-3 px-2 text-xs text-sage-muted">{row.buFunction}</td>
                <td className="py-3 px-2 text-right font-mono">{row.totalTrips}</td>
                <td className="py-3 px-2 text-right font-mono font-semibold text-forest">₹{row.totalSpendCr.toFixed(2)}</td>
                <td className="py-3 px-2 text-right font-mono text-sage-mid">₹{row.avgATP.toLocaleString('en-IN')}</td>
                <td className="py-3 px-2 text-right text-xs text-sage-mid">{row.domTrips} / {row.intTrips}</td>
                <td className="py-3 px-2 text-right"><CorpBadge pct={row.corpFarePct} /></td>
                <td className={`py-3 px-2 pr-0 text-right font-mono text-xs ${row.avgAdvanceDays < 7 ? 'text-danger' : 'text-sage-mid'}`}>
                  {row.avgAdvanceDays.toFixed(1)}d
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-sage-muted">Showing {filtered.length} of {data.length} travellers</p>
    </div>
  )
}

// ─── Non-Compliant Travellers Table ──────────────────────────────────────────

function NonCompliantTable({ data, threshold }: { data: NonCompliantTraveller[]; threshold: number }) {
  const total = data.reduce((s, r) => s + r.costPremiumCr, 0)
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-sage-border">
            {['Traveller', 'BU', 'Non-compliant trips', 'Avg AP Days', 'Cost premium'].map(h => (
              <th key={h} className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide whitespace-nowrap px-2 first:pl-0 last:pr-0 text-left">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.name} className="border-b border-sage-border/50 hover:bg-sage/50 transition-colors">
              <td className="py-3 px-2 pl-0 font-medium text-forest whitespace-nowrap">{row.name}</td>
              <td className="py-3 px-2 text-xs text-sage-mid">{row.bu}</td>
              <td className="py-3 px-2 font-mono text-danger">{row.nonCompliantTrips}</td>
              <td className={`py-3 px-2 font-mono text-xs ${row.avgAdvanceDays < 3 ? 'text-danger' : 'text-sage-mid'}`}>
                {row.avgAdvanceDays.toFixed(1)}d
              </td>
              <td className="py-3 px-2 pr-0 font-mono font-semibold text-danger">
                ₹{(row.costPremiumCr * 100).toFixed(0)}L
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-sage-border">
            <td colSpan={4} className="pt-3 px-2 pl-0 text-xs font-medium text-sage-mid">
              Total recoverable savings (ADV_PURCHACE &lt; {threshold}d)
            </td>
            <td className="pt-3 px-2 pr-0 text-right font-mono font-bold text-forest">
              ₹{(total * 100).toFixed(0)}L
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TravellerIntelligencePage() {
  const {
    kpis,
    topTravellers,
    paretoData,
    frequencyBuckets,
    complianceBubbles,
    nonCompliant,
    apBuckets,
    policyThresholdDays,
  } = useAirTraveller()

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* Header + Export */}
      <PageHeader
        title="Traveller Intelligence"
        breadcrumb={['Air Analytics', 'Traveller Intelligence']}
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

      {/* ── Section B: Top Travellers Table ── */}
      <ChartWrapper
        title="Top Travellers by Spend"
        subtitle="Top 20 travellers · sort by any column · search by name or BU"
      >
        <TravellerTable data={topTravellers} />
      </ChartWrapper>

      {/* ── Section C: Spend Concentration + Frequency Distribution ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper
          title="Spend Concentration (Pareto)"
          subtitle="Top 20 travellers by spend · line = cumulative % of total"
        >
          <ParetoChart data={paretoData} height={260} />
        </ChartWrapper>

        <ChartWrapper
          title="Trip Frequency Distribution"
          subtitle="Traveller count by annual trip frequency bracket"
        >
          <FrequencyHistogram data={frequencyBuckets} height={240} />
        </ChartWrapper>
      </div>

      {/* ── Section D: Compliance Scatter ── */}
      <ChartWrapper
        title="Traveller Compliance Map"
        subtitle="Advance days vs total spend · bubble size = trips · color = corp fare %"
      >
        <ComplianceScatterChart
          data={complianceBubbles}
          policyThreshold={policyThresholdDays}
          height={340}
        />
      </ChartWrapper>

      {/* ── Section E: Non-Compliant Table + AP Histogram ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper
          title="Non-Compliant Travellers"
          subtitle={`Booked < ${policyThresholdDays}d advance · ranked by cost premium`}
        >
          <NonCompliantTable data={nonCompliant} threshold={policyThresholdDays} />
        </ChartWrapper>

        <ChartWrapper
          title="Advance Purchase Distribution"
          subtitle={`Lead-time histogram · policy threshold ${policyThresholdDays}d · avg 7.9d`}
        >
          <APHistogramChart
            data={apBuckets}
            policyThreshold={policyThresholdDays}
            avgDays={7.9}
            height={240}
          />
        </ChartWrapper>
      </div>

    </div>
  )
}
