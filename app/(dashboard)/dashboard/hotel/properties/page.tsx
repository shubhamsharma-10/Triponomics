"use client"
// app/(dashboard)/dashboard/hotel/properties/page.tsx
// Hotel Analytics · Page 3.2 — Property Intelligence
// Sections: A KPIs · B Chain Ranking · C Star Deep-Dive · D Property Table · E Sub-chain+AccomType · F ARR vs AP Scatter

import { useState, useMemo } from "react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ScatterChart, Scatter,
  ZAxis, ReferenceLine, Legend,
} from "recharts"
import { Building2, Calendar, Star, Globe, Download, Search, ArrowUpDown, ChevronUp, ChevronDown } from "lucide-react"

import { PageHeader }         from "@/components/layout/PageHeader"
import { KPICard }            from "@/components/data-display/KPICard"
import { ChartWrapper }       from "@/components/charts/ChartWrapper"
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart"
import { useHotelProperty }   from "@/hooks/useHotelAnalytics"
import { CHART_COLORS }       from "@/lib/utils/constants"
import type {
  HotelChainVolumeItem, HotelChainARRItem,
  HotelStarDeepItem, HotelPropertyRow,
  HotelSubChainItem, HotelAccomTypeItem,
  HotelARRScatterPoint,
} from "@/types/analytics"

// ─── Filter bar ────────────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Star Category", icon: Star      },
    { label: "Country",       icon: Globe     },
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

function ExportButton() {
  return (
    <button
      type="button"
      className="flex items-center gap-2 text-sm font-medium text-sage-mid bg-white border border-sage-border rounded-xl px-4 py-2 hover:border-forest hover:text-forest transition-colors shadow-card"
    >
      <Download size={14} />
      Export
    </button>
  )
}

// ─── Section B Left: Chain by Volume (coloured by corp%) ─────────────────────

function ChainVolumeChart({ data }: { data: HotelChainVolumeItem[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 64, left: 8, bottom: 0 }} barCategoryGap="28%">
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" horizontal={false} />
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
          formatter={(v, name) => [
            name === 'bookings' ? (v as number).toLocaleString('en-IN') : `₹${(v as number).toFixed(2)}L`,
            name === 'bookings' ? 'Bookings' : 'Spend',
          ]}
        />
        <Bar dataKey="bookings" radius={[0, 6, 6, 0]} maxBarSize={18}>
          {data.map((d, i) => (
            <Cell
              key={i}
              fill={d.corpPct >= 70 ? CHART_COLORS.primary : CHART_COLORS.warning}
              fillOpacity={0.85}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

// ─── Section B Right: Chain by ARR ────────────────────────────────────────────
// HorizontalBarChart accepts { name, value } — map arr to value

// ─── Section C: Star Category Deep-Dive (grouped horizontal bars) ─────────────

function StarDeepDiveChart({ data }: { data: HotelStarDeepItem[] }) {
  const STAR_COLORS = [CHART_COLORS.primary, CHART_COLORS.tertiary, CHART_COLORS.secondary, CHART_COLORS.priorYear]

  return (
    <div className="space-y-4">
      {data.map((star, i) => {
        const maxBookings = Math.max(...data.map(d => d.bookings))
        const maxSpend    = Math.max(...data.map(d => d.spendL))
        const color = STAR_COLORS[i]
        return (
          <div key={star.name} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: color }} />
                <span className="text-sm font-medium text-forest">{star.name}</span>
              </div>
              <div className="flex gap-6 text-xs text-sage-mid font-mono">
                <span>{star.bookings.toLocaleString('en-IN')} bookings</span>
                <span>₹{star.spendL.toFixed(1)}L</span>
                <span className="font-semibold text-forest">₹{star.arr}/night ARR</span>
              </div>
            </div>
            {/* Bookings bar */}
            <div className="flex gap-1 items-center">
              <span className="text-xs text-sage-muted w-16 shrink-0">Bookings</span>
              <div className="flex-1 bg-sage-border rounded-full h-2 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${(star.bookings / maxBookings) * 100}%`, background: color, opacity: 0.9 }}
                />
              </div>
            </div>
            {/* Spend bar */}
            <div className="flex gap-1 items-center">
              <span className="text-xs text-sage-muted w-16 shrink-0">Spend</span>
              <div className="flex-1 bg-sage-border rounded-full h-2 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${(star.spendL / maxSpend) * 100}%`, background: color, opacity: 0.65 }}
                />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Section D: Property Detail Table ─────────────────────────────────────────

type PropSortKey = keyof Pick<HotelPropertyRow, 'bookings' | 'nights' | 'spendL' | 'arr' | 'corpPct' | 'avgAdvanceDays'>

const STAR_BADGE: Record<string, string> = {
  '5 Star':     'bg-parrot text-forest',
  '4 Star':     'bg-sage text-sage-mid',
  '3 Star':     'bg-sage-border text-sage-mid',
  'Guest House': 'bg-white border border-sage-border text-sage-muted',
}

function SortIcon({ active, dir }: { active: boolean; dir: 'asc' | 'desc' }) {
  if (!active) return <ArrowUpDown size={11} className="opacity-40 text-sage-muted" />
  return dir === 'asc' ? <ChevronUp size={11} className="text-forest" /> : <ChevronDown size={11} className="text-forest" />
}

function CorpPill({ pct }: { pct: number }) {
  const cls = pct >= 75 ? 'bg-parrot text-forest' : pct >= 60 ? 'bg-warning/20 text-warning-text' : 'bg-danger-subtle text-danger-text'
  return <span className={`inline-flex text-xs font-semibold rounded-full px-2 py-0.5 ${cls}`}>{pct}%</span>
}

const PROP_COLS: Array<{ key: string; label: string; sortKey?: PropSortKey; align?: 'left' | 'right' }> = [
  { key: 'name',           label: 'Property',    align: 'left'  },
  { key: 'chain',          label: 'Chain',       align: 'left'  },
  { key: 'city',           label: 'City',        align: 'left'  },
  { key: 'star',           label: 'Star',        align: 'left'  },
  { key: 'bookings',       label: 'Bookings',    sortKey: 'bookings',       align: 'right' },
  { key: 'nights',         label: 'Nights',      sortKey: 'nights',         align: 'right' },
  { key: 'spendL',         label: 'Spend',       sortKey: 'spendL',         align: 'right' },
  { key: 'arr',            label: 'ARR',         sortKey: 'arr',            align: 'right' },
  { key: 'corpPct',        label: 'Corp %',      sortKey: 'corpPct',        align: 'right' },
  { key: 'avgAdvanceDays', label: 'Adv Days',    sortKey: 'avgAdvanceDays', align: 'right' },
]

function PropertyTable({ data }: { data: HotelPropertyRow[] }) {
  const [sortKey, setSortKey]   = useState<PropSortKey>('spendL')
  const [sortDir, setSortDir]   = useState<'asc' | 'desc'>('desc')
  const [search, setSearch]     = useState('')

  function handleSort(key: PropSortKey) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return [...data]
      .filter(r => !q || r.name.toLowerCase().includes(q) || r.city.toLowerCase().includes(q))
      .sort((a, b) => (a[sortKey] - b[sortKey]) * (sortDir === 'asc' ? 1 : -1))
  }, [data, sortKey, sortDir, search])

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative w-64">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-muted" />
        <input
          type="text"
          placeholder="Search property or city…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-sage-border rounded-xl text-forest placeholder:text-sage-muted focus:outline-none focus:border-forest transition-colors"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sage-border">
              {PROP_COLS.map((col) => (
                <th
                  key={col.key}
                  className={`pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide whitespace-nowrap px-2 first:pl-0 last:pr-0 ${col.align === 'right' ? 'text-right' : 'text-left'} ${col.sortKey ? 'cursor-pointer hover:text-forest select-none' : ''}`}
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
              <tr key={row.name} className="border-b border-sage-border/50 hover:bg-sage/50 transition-colors">
                <td className="py-3 px-2 pl-0 font-medium text-forest text-xs max-w-[180px] truncate">{row.name}</td>
                <td className="py-3 px-2 text-xs text-sage-mid whitespace-nowrap">{row.chain}</td>
                <td className="py-3 px-2 text-xs text-sage-mid">{row.city}</td>
                <td className="py-3 px-2">
                  <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${STAR_BADGE[row.star]}`}>{row.star}</span>
                </td>
                <td className="py-3 px-2 text-right font-mono text-xs">{row.bookings.toLocaleString('en-IN')}</td>
                <td className="py-3 px-2 text-right font-mono text-xs text-sage-mid">{row.nights.toLocaleString('en-IN')}</td>
                <td className="py-3 px-2 text-right font-mono font-semibold text-forest text-xs">₹{row.spendL.toFixed(2)}L</td>
                <td className="py-3 px-2 text-right font-mono text-xs text-sage-mid">₹{row.arr}/n</td>
                <td className="py-3 px-2 text-right"><CorpPill pct={row.corpPct} /></td>
                <td className="py-3 px-2 pr-0 text-right font-mono text-xs text-sage-mid">{row.avgAdvanceDays.toFixed(1)}d</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="text-center text-xs text-sage-muted py-8">No properties match your search.</p>
        )}
      </div>
    </div>
  )
}

// ─── Section E: Sub-chain + Accommodation Type ────────────────────────────────

function ProportionBars({ data, labelKey, valueKey, title }: {
  data: (HotelSubChainItem | HotelAccomTypeItem)[]
  labelKey: 'name'
  valueKey: 'bookings' | 'spendL'
  title: string
}) {
  const max = Math.max(...data.map(d => d[valueKey] as number))
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">{title}</p>
      {data.map((d, i) => {
        const val = d[valueKey] as number
        const opacity = 1 - i * 0.06
        return (
          <div key={d.name} className="flex items-center gap-3">
            <span className="text-xs text-sage-mid w-24 shrink-0 truncate">{d.name}</span>
            <div className="flex-1 bg-sage-border rounded-full h-2.5 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${(val / max) * 100}%`, background: CHART_COLORS.primary, opacity }}
              />
            </div>
            <span className="text-xs font-mono text-forest w-16 text-right">
              {valueKey === 'spendL' ? `₹${val.toFixed(1)}L` : val.toLocaleString('en-IN')}
            </span>
          </div>
        )
      })}
    </div>
  )
}

// ─── Section F: ARR vs Advance Purchase Scatter ───────────────────────────────

function ARRScatterChart({ data }: { data: HotelARRScatterPoint[] }) {
  const corp   = data.filter(d =>  d.isCorporate)
  const retail = data.filter(d => !d.isCorporate)

  return (
    <div className="space-y-3">
      {/* Legend */}
      <div className="flex gap-4 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full inline-block" style={{ background: CHART_COLORS.primary }} />
          <span className="text-sage-mid">Corporate rate</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full inline-block" style={{ background: CHART_COLORS.danger }} />
          <span className="text-sage-mid">Retail rate</span>
        </span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <ScatterChart margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" />
          <XAxis
            type="number" dataKey="advanceDays" name="Advance Days"
            label={{ value: 'Advance Days', position: 'insideBottom', offset: -2, fontSize: 10, fill: CHART_COLORS.tertiary }}
            tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false}
          />
          <YAxis
            type="number" dataKey="arr" name="ARR"
            tickFormatter={(v) => `₹${v}`}
            tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={52}
          />
          <ZAxis range={[40, 40]} />
          <Tooltip
            cursor={{ strokeDasharray: '3 3' }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null
              const d = payload[0].payload as HotelARRScatterPoint
              return (
                <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1 min-w-[140px]">
                  <p className="font-semibold">{d.city}</p>
                  <p className="flex justify-between gap-4">
                    <span className="text-white/70">Advance</span>
                    <span className="font-mono">{d.advanceDays}d</span>
                  </p>
                  <p className="flex justify-between gap-4">
                    <span className="text-white/70">ARR</span>
                    <span className="font-mono">₹{d.arr}/night</span>
                  </p>
                  <p className="flex justify-between gap-4">
                    <span className="text-white/70">Rate</span>
                    <span>{d.isCorporate ? 'Corporate' : 'Retail'}</span>
                  </p>
                </div>
              )
            }}
          />
          {/* Policy threshold: 7 days */}
          <ReferenceLine
            x={7} stroke={CHART_COLORS.warning} strokeDasharray="5 4" strokeWidth={1.5}
            label={{ value: 'Policy 7d', position: 'top', fontSize: 10, fill: CHART_COLORS.warning }}
          />
          <Scatter data={corp}   fill={CHART_COLORS.primary} fillOpacity={0.7} />
          <Scatter data={retail} fill={CHART_COLORS.danger}  fillOpacity={0.7} />
        </ScatterChart>
      </ResponsiveContainer>
      <p className="text-xs text-sage-muted">
        Advance booking correlates with lower ARR · dots below policy line (7d) show last-minute premium
      </p>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HotelPropertiesPage() {
  const {
    kpis,
    chainVolume,
    chainARR,
    starDeep,
    properties,
    subChains,
    accomTypes,
    arrScatter,
  } = useHotelProperty()

  const chainARRChartData = chainARR.map(d => ({ name: d.name, value: d.arr }))
  const subChainChartData = subChains.map(d => ({ name: d.name, value: d.spendL }))
  const accomChartData    = accomTypes.map(d => ({ name: d.name, value: d.bookings }))

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* Header */}
      <PageHeader
        title="Property Intelligence"
        breadcrumb={['Hotel Analytics', 'Property Intelligence']}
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

      {/* ── Section B: Chain by Volume + by ARR ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper
          title="Hotel Chain by Bookings"
          subtitle="Green = corp ≥70% · amber = below corp target"
        >
          <ChainVolumeChart data={chainVolume} />
        </ChartWrapper>

        <ChartWrapper
          title="Hotel Chain by ARR"
          subtitle="₹/night · sorted by cost — drives negotiation priority"
        >
          <HorizontalBarChart
            data={chainARRChartData}
            valueFormatter={(v) => `₹${v}/n`}
            height={300}
          />
        </ChartWrapper>
      </div>

      {/* ── Section C: Star Category Deep-Dive ── */}
      <ChartWrapper
        title="Star Category Analysis"
        subtitle="Bookings + spend + ARR per star tier · 5★+4★ = 79% of volume"
      >
        <StarDeepDiveChart data={starDeep} />
      </ChartWrapper>

      {/* ── Section D: Property Table ── */}
      <ChartWrapper
        title="Property Detail"
        subtitle="Top 15 properties · default sort: spend · search by name or city"
      >
        <PropertyTable data={properties} />
      </ChartWrapper>

      {/* ── Section E: Sub-chain + Accommodation Type ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper
          title="Sub-chain Breakdown"
          subtitle="Marriott umbrella: JW · Westin · Sheraton · Le Méridien"
        >
          <div className="space-y-6">
            <ProportionBars data={subChains} labelKey="name" valueKey="spendL" title="Spend ₹L" />
            <ProportionBars data={subChains} labelKey="name" valueKey="bookings" title="Bookings" />
          </div>
        </ChartWrapper>

        <ChartWrapper
          title="Accommodation Type"
          subtitle="Hotel · Serviced Apartment · Guest House"
        >
          <div className="space-y-6">
            <ProportionBars data={accomTypes} labelKey="name" valueKey="spendL" title="Spend ₹L" />
            <ProportionBars data={accomTypes} labelKey="name" valueKey="bookings" title="Bookings" />
          </div>
        </ChartWrapper>
      </div>

      {/* ── Section F: ARR vs Advance Purchase Scatter ── */}
      <ChartWrapper
        title="ARR vs Advance Purchase"
        subtitle="Earlier booking = lower room rate · corp vs retail rate comparison"
      >
        <ARRScatterChart data={arrScatter} />
      </ChartWrapper>

    </div>
  )
}
