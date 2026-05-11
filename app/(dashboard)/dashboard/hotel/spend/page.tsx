"use client"
// app/(dashboard)/dashboard/hotel/spend/page.tsx
// Hotel Analytics · Page 3.1 — Spend Overview
// Sections: A KPIs · B Monthly Trend · C BU + Mode · D Star + CorpRetail · E AP + Payment

import { useState } from "react"
import {
  AreaChart, Area, BarChart, Bar, Cell, LineChart, Line,
  PieChart, Pie, Tooltip, XAxis, YAxis, CartesianGrid,
  ResponsiveContainer, Legend, Treemap, ReferenceLine,
} from "recharts"
import { Building2, Calendar, Globe, Star, Download } from "lucide-react"

import { PageHeader }         from "@/components/layout/PageHeader"
import { KPICard }            from "@/components/data-display/KPICard"
import { ChartWrapper }       from "@/components/charts/ChartWrapper"
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart"
import { APHistogramChart }   from "@/components/charts/APHistogramChart"
import { useHotelSpend }      from "@/hooks/useHotelAnalytics"
import { CHART_COLORS }       from "@/lib/utils/constants"
import { HOTEL_AP_POLICY_DAYS, HOTEL_AP_AVG_DAYS } from "@/lib/mock/hotel.mock"
import type {
  HotelMonthlyPoint, HotelBookingModeSummary, HotelStarItem,
  HotelPaymentItem, HotelBookingTermItem,
} from "@/types/analytics"

// ─── Filter bar ────────────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Segment",       icon: Globe     },
    { label: "Business Unit", icon: Building2 },
    { label: "Star Category", icon: Star      },
    { label: "Corp / Retail", icon: Building2 },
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

// ─── Section B: Monthly Spend + Nights Trend ─────────────────────────────────

function HotelMonthlyChart({ data }: { data: HotelMonthlyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 4, right: 48, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gradHotelDom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={CHART_COLORS.primary}   stopOpacity={0.35} />
            <stop offset="95%" stopColor={CHART_COLORS.primary}   stopOpacity={0.04} />
          </linearGradient>
          <linearGradient id="gradHotelInt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={CHART_COLORS.secondary} stopOpacity={0.40} />
            <stop offset="95%" stopColor={CHART_COLORS.secondary} stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
        {/* Left Y — spend */}
        <YAxis yAxisId="spend" tickFormatter={(v) => `₹${v}L`} tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={44} />
        {/* Right Y — nights */}
        <YAxis yAxisId="nights" orientation="right" tickFormatter={(v) => `${(v / 1000).toFixed(1)}K`} tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={40} />
        <Tooltip
          contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600, marginBottom: 4 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
          formatter={(v, name) => {
            if (name === 'domestic')      return [`₹${(v as number).toFixed(2)}L`, 'Domestic']
            if (name === 'international') return [`₹${(v as number).toFixed(2)}L`, 'International']
            if (name === 'nights')        return [(v as number).toLocaleString('en-IN'), 'Nights']
            if (name === 'priorYear')     return [`₹${(v as number).toFixed(2)}L`, 'Prior Year']
            return [`${v}`, `${name}`]
          }}
        />
        <Legend formatter={(v) => ({ domestic: 'Domestic', international: 'International', nights: 'Nights', priorYear: 'Prior Year' }[v as string] ?? v)} wrapperStyle={{ fontSize: 11 }} />
        <Area yAxisId="spend" type="monotone" dataKey="domestic"      stackId="spend" stroke={CHART_COLORS.primary}   fill="url(#gradHotelDom)" strokeWidth={2} dot={false} />
        <Area yAxisId="spend" type="monotone" dataKey="international" stackId="spend" stroke={CHART_COLORS.secondary} fill="url(#gradHotelInt)" strokeWidth={2} dot={false} />
        <Line yAxisId="spend" type="monotone" dataKey="priorYear" stroke={CHART_COLORS.priorYear} strokeWidth={1.5} strokeDasharray="5 4" dot={false} />
        <Line yAxisId="nights" type="monotone" dataKey="nights" stroke={CHART_COLORS.warning} strokeWidth={1.5} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

// ─── Section C Left: Spend by BU ─────────────────────────────────────────────
// Uses HorizontalBarChart — map BU data to SingleBarItem shape

// ─── Section C Right: Booking Mode ───────────────────────────────────────────

function BookingModePanel({ data }: { data: HotelBookingModeSummary }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Two large KPI tiles */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Online',  count: data.onlineCount,  pct: data.onlinePct,  color: 'bg-parrot text-forest' },
          { label: 'Offline', count: data.offlineCount, pct: data.offlinePct, color: 'bg-sage text-sage-mid' },
        ].map((m) => (
          <div key={m.label} className="bg-white border border-sage-border rounded-2xl p-4 flex flex-col gap-1">
            <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">{m.label}</p>
            <p className="text-2xl font-bold font-display text-forest">{m.count.toLocaleString('en-IN')}</p>
            <span className={`self-start text-xs font-semibold rounded-full px-2.5 py-0.5 ${m.color}`}>{m.pct}%</span>
          </div>
        ))}
      </div>
      {/* Monthly trend */}
      <ResponsiveContainer width="100%" height={140}>
        <LineChart data={data.trend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 9, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={2} />
          <YAxis tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={32} />
          <Tooltip
            contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
            labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
            itemStyle={{ color: CHART_COLORS.tooltipText }}
            formatter={(v, name) => [v, (name as string) === 'online' ? 'Online' : 'Offline']}
          />
          <Legend formatter={(v) => v === 'online' ? 'Online' : 'Offline'} wrapperStyle={{ fontSize: 10 }} />
          <Line type="monotone" dataKey="online"  stroke={CHART_COLORS.primary}   strokeWidth={2} dot={false} activeDot={{ r: 3 }} />
          <Line type="monotone" dataKey="offline" stroke={CHART_COLORS.secondary} strokeWidth={2} dot={false} activeDot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Section D Left: Star Category Treemap ────────────────────────────────────

const STAR_COLORS: Record<string, string> = {
  '5 Star':     CHART_COLORS.primary,
  '4 Star':     CHART_COLORS.tertiary,
  '3 Star':     CHART_COLORS.secondary,
  'Guest House': CHART_COLORS.priorYear,
}

function StarTreemapContent(props: {
  x?: number; y?: number; width?: number; height?: number;
  name?: string; spend?: number; spendPct?: number; bookings?: number
}) {
  const { x = 0, y = 0, width = 0, height = 0, name = '', spend = 0, spendPct = 0, bookings = 0 } = props
  const fill = STAR_COLORS[name] ?? CHART_COLORS.tertiary
  if (width < 40 || height < 30) return <rect x={x} y={y} width={width} height={height} fill={fill} rx={6} />
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={fill} rx={6} fillOpacity={0.88} />
      <text x={x + 10} y={y + 20} fontSize={12} fontWeight={700} fill="white">{name}</text>
      {height > 48 && (
        <text x={x + 10} y={y + 36} fontSize={10} fill="rgba(255,255,255,0.85)">₹{spend.toFixed(1)}L · {spendPct}%</text>
      )}
      {height > 60 && (
        <text x={x + 10} y={y + 52} fontSize={10} fill="rgba(255,255,255,0.70)">{bookings.toLocaleString('en-IN')} bookings</text>
      )}
    </g>
  )
}

function StarCategoryTreemap({ data }: { data: HotelStarItem[] }) {
  // Treemap needs a `value` key for sizing
  const treeData = data.map(d => ({ ...d, value: d.spend }))
  return (
    <ResponsiveContainer width="100%" height={280}>
      <Treemap
        data={treeData}
        dataKey="value"
        aspectRatio={4 / 3}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        content={<StarTreemapContent />}
      />
    </ResponsiveContainer>
  )
}

// ─── Section D Right: Corp vs Retail stacked area ────────────────────────────
// Reuses StackedAreaChart logic inline (typed to hotel CorpRetailPoint which is same shape)

function HotelCorpRetailChart({ data }: { data: { month: string; corp: number; retail: number }[] }) {
  const total = data.reduce((s, d) => s + d.corp + d.retail, 0)
  const corpTotal = data.reduce((s, d) => s + d.corp, 0)
  const corpPct = Math.round((corpTotal / total) * 100)
  return (
    <div className="flex flex-col gap-3">
      {/* Mini KPI banner */}
      <div className="flex gap-3 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm inline-block bg-forest" />
          <span className="text-sage-mid font-medium">Corp: {corpPct}%</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm inline-block bg-danger" />
          <span className="text-sage-mid font-medium">Retail: {100 - corpPct}%</span>
        </span>
        <span className="text-sage-muted ml-auto">Target: 75% Corp</span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gradHotelCorp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={CHART_COLORS.primary} stopOpacity={0.35} />
              <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0.04} />
            </linearGradient>
            <linearGradient id="gradHotelRetail" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={CHART_COLORS.danger} stopOpacity={0.35} />
              <stop offset="95%" stopColor={CHART_COLORS.danger} stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
          <YAxis tickFormatter={(v) => `₹${v}L`} tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={48} />
          <Tooltip
            contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
            labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
            itemStyle={{ color: CHART_COLORS.tooltipText }}
            formatter={(v, name) => [`₹${(v as number).toFixed(2)}L`, (name as string) === 'corp' ? 'Corp' : 'Retail']}
          />
          <Legend formatter={(v) => v === 'corp' ? 'Corp' : 'Retail'} wrapperStyle={{ fontSize: 11 }} />
          <Area type="monotone" dataKey="corp"   stackId="cr" stroke={CHART_COLORS.primary} fill="url(#gradHotelCorp)"   strokeWidth={2} dot={false} />
          <Area type="monotone" dataKey="retail" stackId="cr" stroke={CHART_COLORS.danger}  fill="url(#gradHotelRetail)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Section E Right: Payment Mode + Booking Term ────────────────────────────

function PaymentModeChart({ payment, term }: { payment: HotelPaymentItem[]; term: HotelBookingTermItem[] }) {
  const totalP = payment.reduce((s, d) => s + d.count, 0)
  const totalT = term.reduce((s, d) => s + d.count, 0)

  const barColors = [CHART_COLORS.primary, CHART_COLORS.tertiary, CHART_COLORS.secondary, CHART_COLORS.priorYear]

  return (
    <div className="flex flex-col gap-6">
      {/* Payment mode */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">Mode of Payment</p>
        <div className="flex gap-1 h-6 rounded-lg overflow-hidden">
          {payment.map((p, i) => (
            <div
              key={p.name}
              style={{ width: `${(p.count / totalP) * 100}%`, background: barColors[i] }}
              className="h-full transition-all"
              title={`${p.name}: ${p.count.toLocaleString('en-IN')}`}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {payment.map((p, i) => (
            <span key={p.name} className="flex items-center gap-1 text-xs text-sage-mid">
              <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: barColors[i] }} />
              {p.name}: {Math.round((p.count / totalP) * 100)}%
            </span>
          ))}
        </div>
      </div>

      {/* Booking term */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">Booking Term</p>
        <div className="flex gap-1 h-6 rounded-lg overflow-hidden">
          {term.map((t, i) => (
            <div
              key={t.name}
              style={{ width: `${(t.count / totalT) * 100}%`, background: barColors[i] }}
              className="h-full transition-all"
              title={`${t.name}: ${t.count.toLocaleString('en-IN')}`}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {term.map((t, i) => (
            <span key={t.name} className="flex items-center gap-1 text-xs text-sage-mid">
              <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: barColors[i] }} />
              {t.name}: {Math.round((t.count / totalT) * 100)}%
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HotelSpendPage() {
  const {
    kpis,
    monthlyTrend,
    byBU,
    bookingMode,
    starCategory,
    corpRetail,
    apBuckets,
    paymentMode,
    bookingTerm,
  } = useHotelSpend()

  // Map BU data → HorizontalBarChart SingleBarItem shape
  const buChartData = byBU.map(d => ({ name: d.name, value: d.spend }))

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* Header */}
      <PageHeader
        title="Hotel Spend Overview"
        breadcrumb={['Hotel Analytics', 'Spend Overview']}
        action={<ExportButton />}
      />

      {/* Filters */}
      <FilterBar />

      {/* ── Section A: KPI Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* ── Section B: Monthly Spend + Nights Trend ── */}
      <ChartWrapper
        title="Monthly Hotel Spend & Nights"
        subtitle="DOM + INT spend ₹L · nights overlay · prior year dashed"
      >
        <HotelMonthlyChart data={monthlyTrend} />
      </ChartWrapper>

      {/* ── Section C: BU Spend + Booking Mode ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="Spend by Business Unit" subtitle="₹L · corp rate % drives bar colour">
          <HorizontalBarChart
            data={buChartData}
            valueFormatter={(v) => `₹${v.toFixed(1)}L`}
            height={200}
          />
        </ChartWrapper>

        <ChartWrapper title="Mode of Booking" subtitle="Online vs Offline · monthly adoption trend">
          <BookingModePanel data={bookingMode} />
        </ChartWrapper>
      </div>

      {/* ── Section D: Star Category + Corp vs Retail ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper title="Star Category Spend" subtitle="Block size = spend share · 5★+4★ = 83% of total">
          <StarCategoryTreemap data={starCategory} />
        </ChartWrapper>

        <ChartWrapper title="Corp vs Retail Trend" subtitle="Monthly spend ₹L · target 75% corp rate">
          <HotelCorpRetailChart data={corpRetail} />
        </ChartWrapper>
      </div>

      {/* ── Section E: Advance Purchase + Payment / Term ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper
          title="Advance Purchase Distribution"
          subtitle={`Booking lead-time · policy ${HOTEL_AP_POLICY_DAYS}d · avg ${HOTEL_AP_AVG_DAYS}d`}
        >
          <APHistogramChart
            data={apBuckets}
            policyThreshold={HOTEL_AP_POLICY_DAYS}
            avgDays={HOTEL_AP_AVG_DAYS}
            height={220}
          />
        </ChartWrapper>

        <ChartWrapper title="Payment Mode & Booking Term" subtitle="Proportion breakdown · direct billing dominates">
          <PaymentModeChart payment={paymentMode} term={bookingTerm} />
        </ChartWrapper>
      </div>

    </div>
  )
}
