"use client"

import { useState, useMemo } from "react"
import { Plane, Calendar, Building2, Download, ArrowUpDown, ChevronUp, ChevronDown } from "lucide-react"
import { PageHeader } from "@/components/layout/PageHeader"
import { KPICard } from "@/components/data-display/KPICard"
import { ChartWrapper } from "@/components/charts/ChartWrapper"
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart"
import { DualLineChart } from "@/components/charts/DualLineChart"
import { StackedBarChart } from "@/components/charts/StackedBarChart"
import { useAirSupplier } from "@/hooks/useAirAnalytics"
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer,
  BarChart, Bar, Cell, Legend,
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"
import type { AirlineDetailRow, PreferredUtilPoint, AirlineCorpRetailItem, Co2MonthlyPoint } from "@/types/analytics"

// ─── Filter bar ────────────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Airline",       icon: Plane     },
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
      Export Airline Data
    </button>
  )
}

// ─── Section B: Preferred Utilisation Gauge (SVG semicircle speedometer) ────────

function PreferredGauge({ pct, target = 85 }: { pct: number; target?: number }) {
  const CX = 130
  const CY = 130
  const R  = 100
  const SW = 14          // stroke width for track / value arc
  const toRad = (deg: number) => (deg * Math.PI) / 180

  // Point on circle at angle deg (0°=right, 90°=up, 180°=left in SVG coords)
  const pt = (deg: number, r = R) => ({
    x: CX + r * Math.cos(toRad(deg)),
    y: CY - r * Math.sin(toRad(deg)),   // SVG y-axis is inverted
  })

  const arc = (startDeg: number, endDeg: number, r = R) => {
    const s = pt(startDeg, r)
    const e = pt(endDeg,   r)
    // Large arc flag: span > 180°
    const span = ((startDeg - endDeg) + 360) % 360   // CW span
    return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${span > 180 ? 1 : 0} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`
  }

  // pct → angle: 0%=180°, 100%=0°  (linear)
  const pctToAngle = (v: number) => 180 - v * 1.8

  // Zone boundaries in angles
  const dangerEnd  = pctToAngle(60)    // 60% threshold
  const warnEnd    = pctToAngle(75)    // 75% threshold
  const valueAngle = pctToAngle(pct)
  const targetAngle = pctToAngle(target)

  // Needle tip
  const needleTip = pt(valueAngle, R - 18)
  // Tail (opposite direction, short)
  const needleTail = pt(valueAngle + 180, 18)

  // Zone colour for value arc
  const valueColor = pct >= 75 ? CHART_COLORS.primary : pct >= 60 ? CHART_COLORS.warning : CHART_COLORS.danger

  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 260 140" className="w-72">
        {/* ── Track zones (faint background) ── */}
        {/* Red zone: 180° → dangerEnd */}
        <path d={arc(180, dangerEnd)} stroke={CHART_COLORS.danger}  strokeWidth={SW} fill="none" opacity={0.25} strokeLinecap="butt" />
        {/* Amber zone: dangerEnd → warnEnd */}
        <path d={arc(dangerEnd, warnEnd)} stroke={CHART_COLORS.warning} strokeWidth={SW} fill="none" opacity={0.25} strokeLinecap="butt" />
        {/* Green zone: warnEnd → 0° */}
        <path d={arc(warnEnd, 0)} stroke={CHART_COLORS.primary} strokeWidth={SW} fill="none" opacity={0.25} strokeLinecap="butt" />

        {/* ── Value arc (filled up to current %) ── */}
        <path d={arc(180, valueAngle)} stroke={valueColor} strokeWidth={SW} fill="none" strokeLinecap="round" />

        {/* ── Target dashed tick ── */}
        {(() => {
          const o = pt(targetAngle, R + 4)
          const i = pt(targetAngle, R - SW - 4)
          return <line x1={o.x} y1={o.y} x2={i.x} y2={i.y} stroke={CHART_COLORS.warning} strokeWidth={2.5} strokeDasharray="3 2" />
        })()}

        {/* ── Needle ── */}
        <line
          x1={needleTail.x.toFixed(2)} y1={needleTail.y.toFixed(2)}
          x2={needleTip.x.toFixed(2)}  y2={needleTip.y.toFixed(2)}
          stroke={CHART_COLORS.primary} strokeWidth={2.5} strokeLinecap="round"
        />
        <circle cx={CX} cy={CY} r={6} fill={CHART_COLORS.primary} />
        <circle cx={CX} cy={CY} r={3} fill="white" />

        {/* ── Zone labels ── */}
        <text x={pt(180, R + 14).x - 2}  y={pt(180, R + 14).y + 4}  fontSize={9} fill={CHART_COLORS.tertiary} textAnchor="middle">0%</text>
        <text x={pt(108, R + 16).x}       y={pt(108, R + 16).y + 4}  fontSize={9} fill={CHART_COLORS.tertiary} textAnchor="middle">60%</text>
        <text x={pt(45,  R + 16).x}       y={pt(45,  R + 16).y + 4}  fontSize={9} fill={CHART_COLORS.tertiary} textAnchor="middle">75%</text>
        <text x={pt(0,   R + 14).x + 2}   y={pt(0,   R + 14).y + 4}  fontSize={9} fill={CHART_COLORS.tertiary} textAnchor="middle">100%</text>

        {/* ── Centre value ── */}
        <text x={CX} y={CY + 28} fontSize={26} fontWeight={700} fill={CHART_COLORS.primary} textAnchor="middle" fontFamily="var(--font-display, sans-serif)">{pct}%</text>
        <text x={CX} y={CY + 44} fontSize={10} fill={CHART_COLORS.tertiary} textAnchor="middle">Target: {target}%</text>
      </svg>
    </div>
  )
}

// ─── Section B: Preferred Util trend line ────────────────────────────────────

function PreferredTrendLine({ data, target }: { data: PreferredUtilPoint[]; target: number }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
        <YAxis domain={[70, 90]} tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={32} tickFormatter={(v) => `${v}%`} />
        <Tooltip
          formatter={(v) => [`${v}%`, 'Corp fare']}
          contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600, marginBottom: 2 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
        />
        <ReferenceLine y={target} stroke={CHART_COLORS.warning} strokeDasharray="5 4" strokeWidth={1.5}
          label={{ value: `Target ${target}%`, position: 'right', fontSize: 10, fill: CHART_COLORS.warning }} />
        <Line type="monotone" dataKey="corpPct" stroke={CHART_COLORS.primary} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}

// ─── Section C: Airline by Volume (color bars by preferred flag) ───────────────

function AirlineVolumeChart({ data }: { data: { name: string; tickets: number; preferred: boolean }[] }) {
  const max = Math.max(...data.map(d => d.tickets))
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 60, left: 8, bottom: 0 }} barCategoryGap="28%">
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" horizontal={false} />
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(v) => [(v as number).toLocaleString('en-IN'), 'Tickets']}
          contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
        />
        <Bar dataKey="tickets" radius={[0, 6, 6, 0]} maxBarSize={18}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.preferred ? CHART_COLORS.primary : CHART_COLORS.danger} fillOpacity={0.85} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

// ─── Section E: Corp vs Retail grouped bar ────────────────────────────────────

function CorpRetailAirlineChart({ data }: { data: AirlineCorpRetailItem[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 8, left: 8, bottom: 0 }} barCategoryGap="30%" barGap={3}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" horizontal={false} />
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(v, name) => [`₹${(v as number).toFixed(1)}Cr`, (name as string) === 'corp' ? 'Corp' : 'Retail']}
          contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
        />
        <Legend formatter={(v) => v === 'corp' ? 'Corp fare' : 'Retail fare'} wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="corp"   fill={CHART_COLORS.primary}   radius={[0, 4, 4, 0]} maxBarSize={10} />
        <Bar dataKey="retail" fill={CHART_COLORS.danger}    radius={[0, 4, 4, 0]} maxBarSize={10} />
      </BarChart>
    </ResponsiveContainer>
  )
}

// ─── Section F Left: FSC/LCC spend dual line ─────────────────────────────────
// DualLineChart expects FSCLCCPoint (month/fsc/lcc) — same shape as FscLccSpendPoint
// Cast is safe — identical fields, just different semantic (spend vs count)

// ─── Section G: CO₂ monthly line ─────────────────────────────────────────────

function Co2TrendLine({ data }: { data: Co2MonthlyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
        <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}T`} tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={36} />
        <Tooltip
          formatter={(v) => [`${(v as number / 1000).toFixed(1)}T CO₂`, '']}
          contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
        />
        <Line type="monotone" dataKey="co2Kg" stroke={CHART_COLORS.primary} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}

// ─── Section D: Airline Detail Table ─────────────────────────────────────────

type SortKey = keyof Pick<AirlineDetailRow, 'tickets' | 'totalSpendCr' | 'walletSharePct' | 'avgATP' | 'corpFarePct' | 'avgAdvanceDays' | 'refundRatePct'>

const COLUMNS: Array<{ key: string; label: string; sortKey?: SortKey; align?: 'left' | 'right' }> = [
  { key: 'name',           label: 'Airline',       align: 'left'  },
  { key: 'type',           label: 'Type',          align: 'left'  },
  { key: 'alliance',       label: 'Alliance',      align: 'left'  },
  { key: 'preferred',      label: 'Preferred',     align: 'left'  },
  { key: 'tickets',        label: 'Tickets',       sortKey: 'tickets',        align: 'right' },
  { key: 'totalSpendCr',   label: 'Spend (₹Cr)',   sortKey: 'totalSpendCr',   align: 'right' },
  { key: 'walletSharePct', label: 'Wallet %',      sortKey: 'walletSharePct', align: 'right' },
  { key: 'avgATP',         label: 'Avg ATP',       sortKey: 'avgATP',         align: 'right' },
  { key: 'corpFarePct',    label: 'Corp %',        sortKey: 'corpFarePct',    align: 'right' },
  { key: 'avgAdvanceDays', label: 'Adv Days',      sortKey: 'avgAdvanceDays', align: 'right' },
  { key: 'refundRatePct',  label: 'Refund %',      sortKey: 'refundRatePct',  align: 'right' },
]

function SortIcon({ active, dir }: { active: boolean; dir: 'asc' | 'desc' }) {
  if (!active) return <ArrowUpDown size={11} className="text-sage-muted opacity-50" />
  return dir === 'asc' ? <ChevronUp size={11} className="text-forest" /> : <ChevronDown size={11} className="text-forest" />
}

function CorpBadge({ pct }: { pct: number }) {
  return (
    <span className={`inline-flex items-center text-xs font-semibold rounded-full px-2 py-0.5 ${
      pct >= 85 ? 'bg-parrot text-forest' : pct >= 70 ? 'bg-warning/20 text-warning-text' : 'bg-danger-subtle text-danger-text'
    }`}>
      {pct}%
    </span>
  )
}

function AirlineDetailTable({ data }: { data: AirlineDetailRow[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('tickets')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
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
                  {col.sortKey && <SortIcon active={sortKey === col.sortKey} dir={sortDir} />}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row.name} className="border-b border-sage-border/50 hover:bg-sage/50 transition-colors">
              <td className="py-3 px-2 pl-0 font-medium text-forest whitespace-nowrap">{row.name}</td>
              <td className="py-3 px-2">
                <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${
                  row.type === 'FSC' ? 'bg-sage-border text-sage-mid' : 'bg-parrot/30 text-forest'
                }`}>
                  {row.type}
                </span>
              </td>
              <td className="py-3 px-2 text-xs text-sage-mid whitespace-nowrap">{row.alliance}</td>
              <td className="py-3 px-2 text-center">{row.preferred ? '✅' : '❌'}</td>
              <td className="py-3 px-2 text-right font-mono">{row.tickets.toLocaleString('en-IN')}</td>
              <td className="py-3 px-2 text-right font-mono font-semibold text-forest">₹{row.totalSpendCr.toFixed(1)}</td>
              <td className="py-3 px-2 text-right font-mono text-sage-mid">{row.walletSharePct.toFixed(1)}%</td>
              <td className="py-3 px-2 text-right font-mono text-sage-mid">₹{row.avgATP.toLocaleString('en-IN')}</td>
              <td className="py-3 px-2 text-right"><CorpBadge pct={row.corpFarePct} /></td>
              <td className="py-3 px-2 text-right font-mono text-xs text-sage-mid">{row.avgAdvanceDays.toFixed(1)}d</td>
              <td className={`py-3 px-2 pr-0 text-right font-mono text-xs ${row.refundRatePct > 15 ? 'text-danger' : 'text-sage-mid'}`}>
                {row.refundRatePct.toFixed(1)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AirSupplierPage() {
  const {
    kpis,
    preferredUtilPct,
    preferredUtilTrend,
    airlineByVolume,
    airlineBySpend,
    airlineDetail,
    airlineCorpRetail,
    fscLccSpend,
    fscLccByRoute,
    co2ByBu,
    co2Monthly,
    totalCo2Kg,
  } = useAirSupplier()

  const bySpendChartData = airlineBySpend.map(d => ({ name: d.name, value: d.spend, pct: d.pct }))
  const co2ByBuChartData = co2ByBu.map(d => ({ name: d.name, value: Math.round(d.co2Kg / 1000) }))
  const fscLccLineData = fscLccSpend as unknown as { month: string; fsc: number; lcc: number }[]
  const fscLccByRouteData = fscLccByRoute as unknown as { [key: string]: string | number }[]

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* Header + Export */}
      <PageHeader
        title="Airline & Supplier"
        breadcrumb={['Air Analytics', 'Airline & Supplier']}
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

      {/* ── Section B: Preferred Utilisation ── */}
      <ChartWrapper
        title="Preferred Utilisation"
        subtitle="Corp fare % · target 85% · monthly trend"
      >
        <div className="grid grid-cols-1 xl:grid-cols-[2fr_3fr] gap-6 items-center">
          <div className="flex justify-center py-2">
            <PreferredGauge pct={preferredUtilPct} target={85} />
          </div>
          <PreferredTrendLine data={preferredUtilTrend} target={85} />
        </div>
      </ChartWrapper>

      {/* ── Section C: Airline by Volume + by Spend ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="Airline by Ticket Volume" subtitle="Green = preferred supplier · red = non-preferred">
          <AirlineVolumeChart data={airlineByVolume} />
        </ChartWrapper>

        <ChartWrapper title="Airline by Spend" subtitle="₹Cr · % of total wallet share">
          <HorizontalBarChart
            data={bySpendChartData}
            valueFormatter={(v) => `₹${v.toFixed(1)}Cr`}
            height={260}
          />
        </ChartWrapper>
      </div>

      {/* ── Section D: Airline Detail Table ── */}
      <ChartWrapper
        title="Airline Detail"
        subtitle="8 airlines · click column headers to sort · refund % highlights in red above 15%"
      >
        <AirlineDetailTable data={airlineDetail} />
      </ChartWrapper>

      {/* ── Section E: Corp vs Retail by Airline ── */}
      <ChartWrapper
        title="Corp vs Retail by Airline"
        subtitle="Spend split by fare category · identifies retail leakage per supplier"
      >
        <CorpRetailAirlineChart data={airlineCorpRetail} />
      </ChartWrapper>

      {/* ── Section F: FSC/LCC Spend + by Route ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="FSC vs LCC Spend Trend" subtitle="Monthly spend ₹Cr by carrier type">
          <DualLineChart data={fscLccLineData as any} />
        </ChartWrapper>

        <ChartWrapper title="FSC vs LCC by Route" subtitle="Top 10 routes · stacked spend ₹Cr · INT routes are FSC-heavy">
          <StackedBarChart
            data={fscLccByRouteData}
            xKey="route"
            primaryKey="fsc"
            secondaryKey="lcc"
            primaryLabel="FSC"
            secondaryLabel="LCC"
            valueFormatter={(v) => `₹${v.toFixed(1)}Cr`}
            height={260}
          />
        </ChartWrapper>
      </div>

      {/* ── Section G: CO₂ Emissions ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper
          title="CO₂ by Business Unit"
          subtitle={`Total: ${(totalCo2Kg / 1_000_000).toFixed(1)}K tonnes · data available for 85% of trips`}
        >
          <HorizontalBarChart
            data={co2ByBuChartData}
            valueFormatter={(v) => `${v}T`}
            height={260}
          />
        </ChartWrapper>

        <ChartWrapper
          title="CO₂ Monthly Trend"
          subtitle="Tonnes CO₂ equivalent · net-new · not in Grafana"
        >
          <Co2TrendLine data={co2Monthly} />
        </ChartWrapper>
      </div>

    </div>
  )
}
