"use client"

import { useState }                   from "react"
import {
  AreaChart, Area,
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid,
  Tooltip, Legend,
  ResponsiveContainer, Cell,
  ReferenceLine,
} from "recharts"
import {
  CreditCard, TrendingUp, TrendingDown,
  Calendar, Building2, Layers, ChevronDown, Download,
} from "lucide-react"

import { PageHeader }           from "@/components/layout/PageHeader"
import { ChartWrapper }         from "@/components/charts/ChartWrapper"
import { HorizontalBarChart }   from "@/components/charts/HorizontalBarChart"
import { SankeyChart }          from "@/components/charts/SankeyChart"
import { useSpendSummary }      from "@/hooks/useFinanceData"
import { CHART_COLORS }         from "@/lib/utils/constants"
import { cn }                   from "@/lib/utils/cn"
import type { FinanceKPI }       from "@/types/finance"

// ─── KPI Card ─────────────────────────────────────────────────────────────────

function FinanceKPICard({ kpi }: { kpi: FinanceKPI }) {
  const isPositive = (kpi.delta ?? 0) >= 0
  const isShare    = kpi.deltaType === 'share'
  return (
    <div className="bg-white rounded-2xl border border-sage-border shadow-card p-5 flex flex-col gap-3">
      <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">{kpi.label}</p>
      <div className="flex items-end justify-between gap-2">
        <span className="text-2xl font-bold font-display text-forest leading-none">{kpi.value}</span>
        {kpi.delta !== undefined && (
          isShare ? (
            <span className="shrink-0 text-xs font-medium bg-sage text-sage-mid rounded-full px-2.5 py-1">
              {kpi.delta}% {kpi.deltaLabel}
            </span>
          ) : (
            <span className={cn(
              "shrink-0 flex items-center gap-0.5 text-xs font-semibold rounded-full px-2.5 py-1",
              isPositive ? "bg-parrot text-forest" : "bg-danger-subtle text-danger-text"
            )}>
              {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {isPositive ? '+' : ''}{kpi.delta}%
            </span>
          )
        )}
      </div>
      {kpi.sublabel && <p className="text-xs text-sage-muted leading-snug">{kpi.sublabel}</p>}
      {kpi.note && (
        <p className="text-xs text-warning font-medium">{kpi.note}</p>
      )}
    </div>
  )
}

// ─── Filter bar ───────────────────────────────────────────────────────────────

const FILTERS = [
  { label: "Date Range",    icon: Calendar  },
  { label: "Business Unit", icon: Building2 },
  { label: "Cost Centre",   icon: Layers    },
  { label: "Segment",       icon: ChevronDown },
]

function FilterBar() {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {FILTERS.map((f) => (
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

// ─── Section B — Monthly Spend Trend tooltip ──────────────────────────────────

function SpendTooltip({ active, payload, label }: {
  active?:  boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?:   string
}) {
  if (!active || !payload?.length) return null
  const air     = payload.find(p => p.name === 'airOriginal')?.value ?? 0
  const reissue = payload.find(p => p.name === 'airReissue')?.value  ?? 0
  const hotel   = payload.find(p => p.name === 'hotel')?.value       ?? 0
  const refund  = payload.find(p => p.name === 'refund')?.value      ?? 0
  const net     = air + reissue + hotel - refund
  const rows = [
    { label: 'Air (Original)', val: air,     color: CHART_COLORS.primary   },
    { label: 'Reissue',        val: reissue, color: CHART_COLORS.warning   },
    { label: 'Hotel',          val: hotel,   color: CHART_COLORS.secondary },
    { label: 'Refund −',       val: refund,  color: CHART_COLORS.danger    },
    { label: 'Net',            val: net,     color: '#FFFFFF'              },
  ]
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2.5 shadow-lg space-y-1 min-w-44">
      <p className="font-semibold mb-1">{label}</p>
      {rows.map(r => (
        <p key={r.label} className="flex justify-between gap-4">
          <span style={{ color: r.color }}>{r.label}</span>
          <span className="font-mono font-semibold">₹{r.val.toFixed(2)}L</span>
        </p>
      ))}
    </div>
  )
}

function SpendTrendChart({ data }: { data: ReturnType<typeof useSpendSummary>['spendTrend'] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
        <defs>
          {[
            ['gradAir',    CHART_COLORS.primary   ],
            ['gradHotel',  CHART_COLORS.secondary ],
            ['gradReissue',CHART_COLORS.warning   ],
          ].map(([id, color]) => (
            <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={color} stopOpacity={0.35} />
              <stop offset="95%" stopColor={color} stopOpacity={0.05} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
          tickLine={false} axisLine={false} interval={1}
        />
        <YAxis
          tickFormatter={(v) => `₹${v}L`}
          tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
          tickLine={false} axisLine={false} width={48}
        />
        <Tooltip content={<SpendTooltip />} />
        <Legend
          formatter={(v: string) => (
            { airOriginal: 'Air (Original)', airReissue: 'Reissue', hotel: 'Hotel', refund: 'Refund' }[v] ?? v
          )}
          wrapperStyle={{ fontSize: 11 }}
        />
        <Area type="monotone" dataKey="airOriginal" stackId="spend" stroke={CHART_COLORS.primary}    fill="url(#gradAir)"    strokeWidth={2} dot={false} />
        <Area type="monotone" dataKey="airReissue"  stackId="spend" stroke={CHART_COLORS.warning}    fill="url(#gradReissue)" strokeWidth={1.5} dot={false} />
        <Area type="monotone" dataKey="hotel"       stackId="spend" stroke={CHART_COLORS.secondary}  fill="url(#gradHotel)"  strokeWidth={2} dot={false} />
        {/* Refund shown as a separate negative-direction line, not stacked */}
        <Area type="monotone" dataKey="refund" stroke={CHART_COLORS.danger} fill="none" strokeWidth={1.5} strokeDasharray="4 3" dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

// ─── Section D — DOM vs INT mini-KPI cards ────────────────────────────────────

interface DomIntCardProps {
  label: string
  value: number
  type:  'dom' | 'intl'
  mode:  'air' | 'hotel'
}

function DomIntCard({ label, value, type, mode }: DomIntCardProps) {
  return (
    <div className="flex flex-col gap-1 bg-sage/60 rounded-xl px-4 py-3">
      <p className="text-xs text-sage-mid">{label}</p>
      <p className="text-base font-bold font-display text-forest">₹{value.toFixed(2)}L</p>
    </div>
  )
}

// ─── DOM vs INT bar tooltip ────────────────────────────────────────────────────

function DomIntTooltip({ active, payload, label }: {
  active?:  boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?:   string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="flex justify-between gap-4">
          <span style={{ color: p.color }}>{p.name === 'dom' ? 'Domestic' : 'International'}</span>
          <span className="font-mono font-semibold">₹{p.value.toFixed(2)}L</span>
        </p>
      ))}
    </div>
  )
}

// ─── Section E — Reissue bar tooltip ─────────────────────────────────────────

function ReissueTooltip({ active, payload, label }: {
  active?:  boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?:   string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1 min-w-40">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="flex justify-between gap-4">
          <span style={{ color: p.color }}>{p.name === 'count' ? 'Reissues' : '₹ Value'}</span>
          <span className="font-mono font-semibold">
            {p.name === 'count' ? p.value : `₹${p.value.toFixed(3)}L`}
          </span>
        </p>
      ))}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SpendSummaryPage() {
  const data = useSpendSummary()
  const [sankeyFilter, setSankeyFilter] = useState<string | null>(null)

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page header */}
      <PageHeader
        title="Spend Summary"
        breadcrumb={['Finance & Refunds', 'Spend Summary']}
        action={
          <div className="flex items-center gap-3">
            <FilterBar />
            <button
              type="button"
              className="flex items-center gap-2 text-sm font-medium text-sage-mid bg-white border border-sage-border rounded-xl px-4 py-2 hover:border-forest hover:text-forest transition-colors shadow-card"
            >
              <Download size={14} />
              Export
            </button>
          </div>
        }
      />

      {/* ── Section A — KPI Row ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {data.kpis.map((kpi) => (
          <FinanceKPICard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* ── Section B — Monthly Spend Trend ───────────────────────────── */}
      <ChartWrapper
        title="Monthly Spend Trend"
        subtitle="Air (original + reissue) + Hotel stacked — refund deduction shown as dashed line"
      >
        <SpendTrendChart data={data.spendTrend} />
      </ChartWrapper>

      {/* ── Section C — Spend Flow Sankey ─────────────────────────────── */}
      <ChartWrapper
        title="Spend Flow"
        subtitle="Total → Air / Hotel → Business Unit → DOM / INT — band width proportional to ₹ value"
      >
        <div className="overflow-x-auto">
          <SankeyChart
            nodes={data.sankey.nodes}
            links={data.sankey.links}
            height={340}
            onNodeClick={(id) => setSankeyFilter(id === sankeyFilter ? null : id)}
          />
        </div>
        {sankeyFilter && (
          <p className="mt-2 text-xs text-sage-mid">
            Filtered by: <span className="font-medium text-forest">{sankeyFilter}</span>
            <button
              type="button"
              className="ml-2 underline text-danger-text"
              onClick={() => setSankeyFilter(null)}
            >
              clear
            </button>
          </p>
        )}
      </ChartWrapper>

      {/* ── Section D — DOM vs INT + BU Function ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* DOM vs INT */}
        <ChartWrapper
          title="DOM vs INT Spend"
          subtitle="Domestic and International split — Air + Hotel"
        >
          <div className="grid grid-cols-2 gap-3 mb-4">
            <DomIntCard label="DOM Air"   value={data.domInt.domAir}   type="dom"  mode="air"   />
            <DomIntCard label="INT Air"   value={data.domInt.intAir}   type="intl" mode="air"   />
            <DomIntCard label="DOM Hotel" value={data.domInt.domHotel} type="dom"  mode="hotel" />
            <DomIntCard label="INT Hotel" value={data.domInt.intHotel} type="intl" mode="hotel" />
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart
              data={data.domInt.monthly}
              margin={{ top: 0, right: 8, left: 0, bottom: 0 }}
              barCategoryGap="40%" barGap={3}
            >
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                tickLine={false} axisLine={false} interval={1}
              />
              <YAxis
                tickFormatter={(v) => `₹${v}L`}
                tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                tickLine={false} axisLine={false} width={42}
              />
              <Tooltip content={<DomIntTooltip />} />
              <Legend formatter={(v) => v === 'dom' ? 'Domestic' : 'International'} wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="dom"  fill={CHART_COLORS.primary}   radius={[4,4,0,0]} maxBarSize={10} />
              <Bar dataKey="intl" fill={CHART_COLORS.secondary} radius={[4,4,0,0]} maxBarSize={10} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>

        {/* BU Function */}
        <ChartWrapper
          title="Spend by BU Function"
          subtitle="Air original spend by organisational function"
        >
          <HorizontalBarChart
            data={data.byBUFunction.map(d => ({
              name:  d.name,
              value: d.spend,
            }))}
            valueFormatter={(v) => `₹${v.toFixed(2)}L`}
            height={260}
            barColor={CHART_COLORS.primary}
          />
        </ChartWrapper>
      </div>

      {/* ── Section E — Reissue / Change Fee Analysis ─────────────────── */}
      <ChartWrapper
        title="Reissue & Change Fee Analysis"
        subtitle="Reissues are a hidden cost of poor planning — tracked separately from refunds"
      >
        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Reissue Value', value: `₹${data.reissue.totalValue.toFixed(2)}L` },
            { label: 'Reissue Count',       value: data.reissue.totalCount.toLocaleString('en-IN') },
            { label: 'Avg Cost / Ticket',   value: `₹${data.reissue.avgCost.toLocaleString('en-IN')}` },
          ].map(c => (
            <div key={c.label} className="bg-sage/60 rounded-xl px-4 py-3 flex flex-col gap-1">
              <p className="text-xs text-sage-mid">{c.label}</p>
              <p className="text-xl font-bold font-display text-forest">{c.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly reissue bar */}
          <div>
            <p className="text-xs font-medium text-sage-mid uppercase tracking-wide mb-3">Monthly Trend</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart
                data={data.reissue.monthly}
                margin={{ top: 0, right: 8, left: 0, bottom: 0 }}
                barCategoryGap="40%" barGap={3}
              >
                <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                  tickLine={false} axisLine={false} interval={1}
                />
                <YAxis
                  yAxisId="count"
                  orientation="left"
                  tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                  tickLine={false} axisLine={false} width={32}
                />
                <YAxis
                  yAxisId="value"
                  orientation="right"
                  tickFormatter={(v) => `₹${v}L`}
                  tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                  tickLine={false} axisLine={false} width={42}
                />
                <Tooltip content={<ReissueTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar yAxisId="count" dataKey="count"      fill={CHART_COLORS.primary}  radius={[4,4,0,0]} maxBarSize={10} name="count" />
                <Bar yAxisId="value" dataKey="valueLakhs" fill={CHART_COLORS.warning}  radius={[4,4,0,0]} maxBarSize={10} name="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* BU reissue table */}
          <div>
            <p className="text-xs font-medium text-sage-mid uppercase tracking-wide mb-3">By Business Unit</p>
            <div className="overflow-x-auto">
              <table className="w-full table-fixed text-xs">
                <colgroup>
                  <col className="w-[40%]" />
                  <col className="w-[20%]" />
                  <col className="w-[22%]" />
                  <col className="w-[18%]" />
                </colgroup>
                <thead>
                  <tr className="border-b border-sage-border">
                    <th className="pb-2 text-left text-sage-mid font-medium uppercase tracking-wide pl-0 pr-3">Business Unit</th>
                    <th className="pb-2 text-right text-sage-mid font-medium uppercase tracking-wide px-3">Count</th>
                    <th className="pb-2 text-right text-sage-mid font-medium uppercase tracking-wide px-3">Value</th>
                    <th className="pb-2 text-right text-sage-mid font-medium uppercase tracking-wide pl-3 pr-0">% of Orig</th>
                  </tr>
                </thead>
                <tbody>
                  {data.reissue.byBU.map((row) => (
                    <tr key={row.bu} className="border-b border-sage-border/50 hover:bg-sage/30 transition-colors">
                      <td className="py-2.5 pl-0 pr-3 font-medium text-forest truncate">{row.bu}</td>
                      <td className="py-2.5 px-3 text-right font-mono text-sage-mid">{row.reissueCount.toLocaleString('en-IN')}</td>
                      <td className="py-2.5 px-3 text-right font-mono text-forest font-semibold">₹{row.value.toFixed(3)}L</td>
                      <td className="py-2.5 pl-3 pr-0 text-right">
                        <span className={cn(
                          "inline-flex items-center text-xs font-semibold rounded-full px-2 py-0.5",
                          row.pctOfOriginal > 2.1
                            ? "bg-danger-subtle text-danger-text"
                            : "bg-sage text-sage-mid"
                        )}>
                          {row.pctOfOriginal.toFixed(2)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </ChartWrapper>
    </div>
  )
}
