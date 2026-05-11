"use client"
// app/(dashboard)/dashboard/hotel/properties/page.tsx
// Hotel Analytics · Page 3.2 — Property Intelligence

import { useState, useMemo } from "react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ScatterChart, Scatter, ZAxis, ReferenceLine,
} from "recharts"
import { Building2, Calendar, Star, Globe, Download, Search, ArrowUpDown, ChevronUp, ChevronDown } from "lucide-react"

import { PageHeader }         from "@/components/layout/PageHeader"
import { KPICard }            from "@/components/data-display/KPICard"
import { ChartWrapper }       from "@/components/charts/ChartWrapper"
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart"
import { DonutChart }         from "@/components/charts/DonutChart"
import { LollipopChart }      from "@/components/charts/LollipopChart"
import { useHotelProperty }   from "@/hooks/useHotelAnalytics"
import { CHART_COLORS }       from "@/lib/utils/constants"
import type {
  HotelChainVolumeItem,
  HotelStarDeepItem,
  HotelPropertyRow,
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

// ─── Section B Left: Chain by Volume ──────────────────────────────────────────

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
            <Cell key={i} fill={d.corpPct >= 70 ? CHART_COLORS.primary : CHART_COLORS.warning} fillOpacity={0.85} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

// ─── Section C: Star Category Analysis ───────────────────────────────────────
// 3 donuts (composition: bookings / nights / spend) + lollipop (ARR comparison)

const STAR_COLORS = [
  CHART_COLORS.primary,    // 5★
  CHART_COLORS.tertiary,   // 4★
  CHART_COLORS.secondary,  // 3★
  CHART_COLORS.priorYear,  // GH
]

function StarAnalysisPanel({ data }: { data: HotelStarDeepItem[] }) {
  const donuts = [
    {
      label:     'Bookings',
      slices:    data.map(d => ({ name: d.name, value: d.bookings })),
      formatter: (v: number) => v.toLocaleString('en-IN'),
    },
    {
      label:     'Nights',
      slices:    data.map(d => ({ name: d.name, value: d.nights })),
      formatter: (v: number) => v.toLocaleString('en-IN'),
    },
    {
      label:     'Spend',
      slices:    data.map(d => ({ name: d.name, value: d.spendL })),
      formatter: (v: number) => `₹${v.toFixed(1)}L`,
    },
  ]
  const arrData = data.map(d => ({ name: d.name, value: d.arr }))

  return (
    <div className="space-y-6">
      {/* Three composition donuts */}
      <div className="grid grid-cols-3 gap-6">
        {donuts.map(m => (
          <DonutChart
            key={m.label}
            data={m.slices}
            label={m.label}
            valueFormatter={m.formatter}
            colors={STAR_COLORS}
            ringHeight={160}
          />
        ))}
      </div>
      {/* ARR lollipop */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">ARR Comparison (avg ₹/night)</p>
        <LollipopChart
          data={arrData}
          colors={STAR_COLORS}
          valueFormatter={(v) => `₹${v}/n`}
          height={160}
          yWidth={96}
        />
      </div>
    </div>
  )
}

// ─── Section D: Property Detail Table ─────────────────────────────────────────

type PropSortKey = keyof Pick<HotelPropertyRow, 'bookings' | 'nights' | 'spendL' | 'arr' | 'corpPct' | 'avgAdvanceDays'>

const STAR_BADGE: Record<string, string> = {
  '5 Star':      'bg-parrot text-forest',
  '4 Star':      'bg-sage text-sage-mid',
  '3 Star':      'bg-sage-border text-sage-mid',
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
  { key: 'name',           label: 'Property',  align: 'left'  },
  { key: 'chain',          label: 'Chain',     align: 'left'  },
  { key: 'city',           label: 'City',      align: 'left'  },
  { key: 'star',           label: 'Star',      align: 'left'  },
  { key: 'bookings',       label: 'Bookings',  sortKey: 'bookings',       align: 'right' },
  { key: 'nights',         label: 'Nights',    sortKey: 'nights',         align: 'right' },
  { key: 'spendL',         label: 'Spend',     sortKey: 'spendL',         align: 'right' },
  { key: 'arr',            label: 'ARR',       sortKey: 'arr',            align: 'right' },
  { key: 'corpPct',        label: 'Corp %',    sortKey: 'corpPct',        align: 'right' },
  { key: 'avgAdvanceDays', label: 'Adv Days',  sortKey: 'avgAdvanceDays', align: 'right' },
]

function PropertyTable({ data }: { data: HotelPropertyRow[] }) {
  const [sortKey, setSortKey] = useState<PropSortKey>('spendL')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [search, setSearch]   = useState('')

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

// ─── Section F: ARR vs Advance Purchase Scatter ───────────────────────────────

function ARRScatterChart({ data }: { data: HotelARRScatterPoint[] }) {
  const corp   = data.filter(d =>  d.isCorporate)
  const retail = data.filter(d => !d.isCorporate)

  return (
    <div className="space-y-3">
      <div className="flex gap-4 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full inline-block" style={{ background: CHART_COLORS.primary }} />
          <span className="text-sage-mid">Corporate rate</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full inline-block" style={{ background: CHART_COLORS.danger }} />
          <span className="text-sage-mid">Retail rate</span>
        </span>
        <span className="text-sage-muted ml-auto text-[10px] leading-5">Policy threshold: 7 days advance</span>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <ScatterChart margin={{ top: 8, right: 24, left: 0, bottom: 32 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" />
          <XAxis
            type="number" dataKey="advanceDays" name="Advance Days"
            domain={[0, 40]} tickCount={9}
            tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={{ stroke: CHART_COLORS.grid }}
            label={{ value: 'Days booked in advance', position: 'insideBottom', offset: -18, fontSize: 11, fill: CHART_COLORS.tertiary }}
          />
          <YAxis
            type="number" dataKey="arr" name="ARR"
            domain={[0, 550]} tickFormatter={(v) => `₹${v}`}
            tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={{ stroke: CHART_COLORS.grid }}
            width={56}
            label={{ value: 'ARR (₹/night)', angle: -90, position: 'insideLeft', offset: 12, fontSize: 11, fill: CHART_COLORS.tertiary }}
          />
          <ZAxis range={[48, 48]} />
          <Tooltip
            cursor={{ stroke: CHART_COLORS.grid, strokeDasharray: '4 3', strokeWidth: 1 }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null
              const d = payload[0].payload as HotelARRScatterPoint
              return (
                <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1 min-w-[148px]">
                  <p className="font-semibold text-sm">{d.city}</p>
                  <p className="flex justify-between gap-4"><span className="text-white/70">Advance</span><span className="font-mono">{d.advanceDays}d</span></p>
                  <p className="flex justify-between gap-4"><span className="text-white/70">ARR</span><span className="font-mono">₹{d.arr}/night</span></p>
                  <p className="flex justify-between gap-4">
                    <span className="text-white/70">Rate type</span>
                    <span className={d.isCorporate ? 'text-parrot' : 'text-danger'}>{d.isCorporate ? 'Corporate' : 'Retail'}</span>
                  </p>
                </div>
              )
            }}
          />
          <ReferenceLine x={7} stroke={CHART_COLORS.warning} strokeDasharray="6 4" strokeWidth={1.5}
            label={{ value: 'Policy 7d', position: 'insideTopLeft', fontSize: 10, fill: CHART_COLORS.warning }}
          />
          <Scatter name="Corporate" data={corp}   fill={CHART_COLORS.primary} fillOpacity={0.75} isAnimationActive={false} />
          <Scatter name="Retail"    data={retail} fill={CHART_COLORS.danger}  fillOpacity={0.75} isAnimationActive={false} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HotelPropertiesPage() {
  const {
    kpis, chainVolume, chainARR, starDeep, properties, subChains, accomTypes, arrScatter,
  } = useHotelProperty()

  const chainARRChartData = chainARR.map(d => ({ name: d.name, value: d.arr }))

  return (
    <div className="flex flex-col gap-6 p-6">

      <PageHeader
        title="Property Intelligence"
        breadcrumb={['Hotel Analytics', 'Property Intelligence']}
        action={<ExportButton />}
      />

      <FilterBar />

      {/* ── Section A: KPI Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpis.map((kpi) => <KPICard key={kpi.id} kpi={kpi} />)}
      </div>

      {/* ── Section B: Chain by Volume + by ARR ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="Hotel Chain by Bookings" subtitle="Green = corp ≥70% · amber = below corp target">
          <ChainVolumeChart data={chainVolume} />
        </ChartWrapper>
        <ChartWrapper title="Hotel Chain by ARR" subtitle="₹/night · sorted highest — drives negotiation priority">
          <HorizontalBarChart data={chainARRChartData} valueFormatter={(v) => `₹${v}/n`} height={300} />
        </ChartWrapper>
      </div>

      {/* ── Section C: Star Category Analysis ── */}
      <ChartWrapper
        title="Star Category Analysis"
        // subtitle="Composition (donuts) + ARR comparison (lollipop) · 5★+4★ = 79% of volume"
      >
        <StarAnalysisPanel data={starDeep} />
      </ChartWrapper>

      {/* ── Section D: Property Table ── */}
      <ChartWrapper title="Property Detail" subtitle="Top 15 properties · default sort: spend · search by name or city">
        <PropertyTable data={properties} />
      </ChartWrapper>

      {/* ── Section E: Sub-chain + Accommodation Type ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="Sub-chain Breakdown" subtitle="Spend ₹L by hotel brand within parent chains">
          <HorizontalBarChart
            data={subChains.map(d => ({ name: d.name, value: d.spendL }))}
            valueFormatter={(v) => `₹${v.toFixed(1)}L`}
            height={300}
          />
        </ChartWrapper>
        <ChartWrapper title="Accommodation Type" subtitle="Hotel · Serviced Apartment · Guest House · by bookings">
          <HorizontalBarChart
            data={accomTypes.map(d => ({ name: d.name, value: d.bookings }))}
            valueFormatter={(v) => v.toLocaleString('en-IN')}
            height={180}
          />
        </ChartWrapper>
      </div>

      {/* ── Section F: ARR vs Advance Purchase Scatter ── */}
      <ChartWrapper title="ARR vs Advance Purchase" subtitle="Earlier booking = lower room rate · corp vs retail">
        <ARRScatterChart data={arrScatter} />
      </ChartWrapper>

    </div>
  )
}
