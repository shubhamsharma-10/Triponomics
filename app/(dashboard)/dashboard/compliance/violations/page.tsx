"use client"

import { useState } from "react"

import {
  AreaChart, Area,
  LineChart, Line,
  XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ReferenceLine,
  ResponsiveContainer,
} from "recharts"
import {
  TrendingUp, TrendingDown, Minus,
  Calendar, Building2, Layers, ChevronDown, Download,
} from "lucide-react"

import { PageHeader }            from "@/components/layout/PageHeader"
import { ChartWrapper }          from "@/components/charts/ChartWrapper"
import { KPICard }               from "@/components/data-display/KPICard"
import { APHistogramChart }      from "@/components/charts/APHistogramChart"
import { useComplianceOverview } from "@/hooks/useComplianceData"
import { CHART_COLORS }          from "@/lib/utils/constants"
import { cn }                    from "@/lib/utils/cn"
import type { BUComplianceRow, ViolationSegment } from "@/types/compliance"


// ─── Filter bar ───────────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: 'Date Range',      icon: Calendar    },
    { label: 'Business Unit',   icon: Building2   },
    { label: 'Segment',         icon: Layers      },
    { label: 'Violation Type',  icon: ChevronDown },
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

// ─── Section B — Trend tooltip ────────────────────────────────────────────────
// Use colored swatch dots — not style.color — since bg-forest makes dark colors invisible

const TREND_META: Record<string, { label: string; color: string }> = {
  overall: { label: 'Overall', color: CHART_COLORS.primary   },
  air:     { label: 'Air',     color: CHART_COLORS.tertiary  },
  hotel:   { label: 'Hotel',   color: CHART_COLORS.secondary },
}

function TrendTooltip({ active, payload, label }: {
  active?:  boolean
  payload?: Array<{ name: string; value: number }>
  label?:   string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2.5 shadow-lg space-y-1.5 min-w-44">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map(p => {
        const meta = TREND_META[p.name]
        return (
          <p key={p.name} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full shrink-0" style={{ background: meta?.color ?? '#fff' }} />
              <span className="text-white/80">{meta?.label ?? p.name}</span>
            </span>
            <span className="font-mono font-semibold">{p.value.toFixed(1)}%</span>
          </p>
        )
      })}
    </div>
  )
}

// ─── Section C — Violation Breakdown stacked bar ──────────────────────────────

function ViolationBreakdownBar({ segments }: { segments: ViolationSegment[] }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const total = segments.reduce((s, v) => s + v.count, 0)
  const hoveredSeg = segments.find(s => s.key === hovered)

  return (
    <div className="space-y-3">
      {/* Hover tooltip */}
      <div className="h-8 flex items-center">
        {hoveredSeg ? (
          <div
            className="flex items-center gap-2 text-xs font-semibold text-white rounded-lg px-3 py-1.5 shadow-sm transition-all"
            style={{ background: hoveredSeg.color }}
          >
            <span>{hoveredSeg.label}</span>
            <span className="opacity-80">·</span>
            <span className="font-mono">{hoveredSeg.count.toLocaleString('en-IN')}</span>
            <span className="opacity-80">({hoveredSeg.pct}%)</span>
          </div>
        ) : (
          <p className="text-xs text-sage-muted">Hover a segment to see details</p>
        )}
      </div>

      {/* 100% stacked bar — tall enough for % labels */}
      <div className="flex w-full h-12 rounded-xl overflow-hidden">
        {segments.map((seg) => (
          <div
            key={seg.key}
            className="flex items-center justify-center text-white text-[11px] font-semibold cursor-pointer transition-opacity"
            style={{
              width:      `${seg.pct}%`,
              background: seg.color,
              opacity:    hovered && hovered !== seg.key ? 0.45 : 0.90,
            }}
            onMouseEnter={() => setHovered(seg.key)}
            onMouseLeave={() => setHovered(null)}
          >
            {seg.pct > 5 ? `${seg.pct}%` : ''}
          </div>
        ))}
      </div>

      {/* Compact legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
        {segments.map((seg) => (
          <button
            key={seg.key}
            type="button"
            className="flex items-center gap-1.5 text-xs transition-opacity"
            style={{ opacity: hovered && hovered !== seg.key ? 0.4 : 1 }}
            onMouseEnter={() => setHovered(seg.key)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="inline-block w-2 h-2 rounded-sm shrink-0" style={{ background: seg.color }} />
            <span className="font-medium text-forest">{seg.label}</span>
            <span className="text-sage-muted font-mono">{seg.pct}%</span>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Section D Left — BU Traffic Light Table ─────────────────────────────────

const RISK_CONFIG = {
  critical: { label: 'Critical', cls: 'bg-danger-bg text-danger-text border border-danger/30' },
  high:     { label: 'High',     cls: 'bg-danger-bg text-danger-text border border-danger/20' },
  medium:   { label: 'Medium',   cls: 'bg-warning-bg text-warning-text border border-warning/30' },
  low:      { label: 'Low',      cls: 'bg-parrot text-forest' },
}

function TrendIcon({ trend }: { trend: BUComplianceRow['trend'] }) {
  if (trend === 'up')   return <TrendingUp   size={13} className="text-forest" />
  if (trend === 'down') return <TrendingDown size={13} className="text-danger-text" />
  return <Minus size={13} className="text-sage-mid" />
}

function BUTrafficTable({ rows }: { rows: BUComplianceRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-fixed text-xs">
        <colgroup>
          <col className="w-[28%]" />
          <col className="w-[12%]" />
          <col className="w-[12%]" />
          <col className="w-[13%]" />
          <col className="w-[13%]" />
          <col className="w-[16%]" />
          <col className="w-[6%]"  />
        </colgroup>
        <thead>
          <tr className="border-b border-sage-border">
            {['Business Unit', 'Trips', 'Compliant', 'Rate', 'Risk', 'Top Violation', '↑↓'].map(h => (
              <th key={h} className="pb-2.5 text-left text-sage-mid font-medium uppercase tracking-wide first:pl-0 last:pr-0 px-2">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const risk = RISK_CONFIG[row.risk]
            const isLast = i === rows.length - 1
            return (
              <tr key={row.bu} className={cn("hover:bg-sage/30 transition-colors cursor-pointer", !isLast && "border-b border-sage-border/50")}>
                <td className="py-2.5 pl-0 pr-2 font-medium text-forest truncate">{row.bu}</td>
                <td className="py-2.5 px-2 font-mono text-sage-mid">{row.totalTrips.toLocaleString('en-IN')}</td>
                <td className="py-2.5 px-2 font-mono text-sage-mid">{row.compliant.toLocaleString('en-IN')}</td>
                <td className="py-2.5 px-2 font-mono font-semibold text-forest">{row.compliancePct.toFixed(1)}%</td>
                <td className="py-2.5 px-2">
                  <span className={cn("text-xs font-semibold rounded-full px-2 py-0.5", risk.cls)}>
                    {risk.label}
                  </span>
                </td>
                <td className="py-2.5 px-2 text-sage-mid">{row.topViolation}</td>
                <td className="py-2.5 pl-2 pr-0"><TrendIcon trend={row.trend} /></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

// ─── Section D Right — Segment compliance tooltip ────────────────────────────

const SEG_META: Record<string, { label: string; color: string }> = {
  dom:  { label: 'Domestic',      color: CHART_COLORS.primary  },
  intl: { label: 'International', color: CHART_COLORS.tertiary },
}

function SegmentTooltip({ active, payload, label }: {
  active?:  boolean
  payload?: Array<{ name: string; value: number }>
  label?:   string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1.5">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map(p => {
        const meta = SEG_META[p.name]
        return (
          <p key={p.name} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full" style={{ background: meta?.color ?? '#fff' }} />
              <span className="text-white/80">{meta?.label ?? p.name}</span>
            </span>
            <span className="font-mono font-semibold">{p.value.toFixed(1)}%</span>
          </p>
        )
      })}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ComplianceOverviewPage() {
  const data = useComplianceOverview()
  const TARGET = 80  // policy compliance target %
  const WARNING = 60 // critical threshold %

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Compliance Overview"
        breadcrumb={['Compliance & Risk', 'Overview']}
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

      {/* ── Alert banner — 34.2% compliance is the most critical number ── */}
      {/* <div className="flex items-start gap-3 bg-danger-bg border border-danger/30 rounded-2xl px-5 py-4">
        <AlertTriangle size={18} className="text-danger-text shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-forest">
            65.8% of trips are non-compliant — only 34.2% meet policy requirements
          </p>
          <p className="text-xs text-sage-mid mt-0.5">
            12,010 of 18,240 trips analysed have at least one policy violation. Last-minute booking is the biggest driver.
          </p>
        </div>
      </div> */}

      {/* ── Section A — KPI Row ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {data.kpis.map(kpi => (
          <KPICard
            key={kpi.id}
            kpi={{
              id:       kpi.id,
              label:    kpi.label,
              value:    kpi.value,
              sublabel: kpi.sublabel,
              delta:    kpi.delta,
            }}
          />
        ))}
      </div>

      {/* ── Section B — Compliance Trend ────────────────────────────────── */}
      <ChartWrapper
        title="Compliance Trend"
        subtitle="Overall · Air · Hotel vs 80% policy target and 60% critical threshold"
      >
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data.trend} margin={{ top: 8, right: 80, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gradOverall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={CHART_COLORS.primary} stopOpacity={0.15} />
                <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
              tickLine={false} axisLine={false} interval={1}
            />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
              tickLine={false} axisLine={false} width={38}
            />
            <Tooltip content={<TrendTooltip />} />
            <Legend
              formatter={(v: string) => TREND_META[v]?.label ?? v}
              wrapperStyle={{ fontSize: 11 }}
            />
            {/* Target line — label floated above the dashed line */}
            <ReferenceLine
              y={TARGET}
              stroke={CHART_COLORS.primary}
              strokeDasharray="6 4"
              strokeWidth={1.5}
              label={{ value: `Target ${TARGET}%`, position: 'insideTopRight', fontSize: 10, fill: CHART_COLORS.primary, dy: -10 }}
            />
            {/* Critical threshold — label floated above the dashed line */}
            <ReferenceLine
              y={WARNING}
              stroke={CHART_COLORS.danger}
              strokeDasharray="6 4"
              strokeWidth={1.5}
              label={{ value: `Critical ${WARNING}%`, position: 'insideTopRight', fontSize: 10, fill: CHART_COLORS.danger, dy: -10 }}
            />
            {/* Data lines — solid, no strokeDasharray */}
            <Area type="monotone" dataKey="overall" stroke={CHART_COLORS.primary}   fill="url(#gradOverall)" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
            <Area type="monotone" dataKey="air"     stroke={CHART_COLORS.tertiary}  fill="none"            strokeWidth={1.5} dot={false} activeDot={{ r: 3 }} />
            <Area type="monotone" dataKey="hotel"   stroke={CHART_COLORS.secondary} fill="none"            strokeWidth={1.5} dot={false} activeDot={{ r: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartWrapper>

      {/* ── Section C — Violation Breakdown ─────────────────────────────── */}
      <ChartWrapper
        title="What Is Causing Non-Compliance?"
        subtitle="100% stacked bar — width proportional to % of total trips · a trip may have multiple violations"
      >
        <ViolationBreakdownBar segments={data.violations} />
      </ChartWrapper>

      {/* ── Section D — BU Table + DOM/INT Segment ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left — BU traffic light table */}
        <ChartWrapper
          title="Compliance by Business Unit"
          subtitle="Traffic light risk rating · click a row to filter the page"
        >
          <BUTrafficTable rows={data.buTable} />
        </ChartWrapper>

        {/* Right — DOM vs INT + line trend */}
        <ChartWrapper
          title="Compliance by Segment"
          subtitle="Domestic vs International — different AP thresholds apply (7d DOM · 14d INT)"
        >
          {/* Summary cards — standard KPICard for consistency */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <KPICard kpi={{
              id:       'dom-compliance',
              label:    'Domestic Compliance',
              value:    `${data.segmentCards.domPct}%`,
              sublabel: 'Policy threshold: 7 days AP',
            }} />
            <KPICard kpi={{
              id:       'intl-compliance',
              label:    'International Compliance',
              value:    `${data.segmentCards.intlPct}%`,
              sublabel: 'Policy threshold: 14 days AP',
            }} />
          </div>
          <p className="mb-2 text-xs font-medium text-sage-mid uppercase tracking-wide">Monthly Trend</p>
          <ResponsiveContainer width="100%" height={175}>
            <LineChart data={data.segmentCards.monthly} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                tickLine={false} axisLine={false} interval={1}
              />
              <YAxis
                domain={[15, 50]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                tickLine={false} axisLine={false} width={36}
              />
              <Tooltip content={<SegmentTooltip />} />
              <Legend
                formatter={(v: string) => v === 'dom' ? 'Domestic' : 'International'}
                wrapperStyle={{ fontSize: 11 }}
              />
              <Line type="monotone" dataKey="dom"  stroke={CHART_COLORS.primary}  strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="intl" stroke={CHART_COLORS.tertiary} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* ── Section E — Advance Purchase Distribution ────────────────────── */}
      <ChartWrapper
        title="Advance Purchase Distribution"
        subtitle="Trips by days booked in advance — red buckets are below policy threshold"
      >
        <APHistogramChart
          data={data.apDistribution.buckets}
          policyThreshold={data.apDistribution.policyThreshold}
          avgDays={data.apDistribution.avgDays}
          height={240}
        />
      </ChartWrapper>
    </div>
  )
}
