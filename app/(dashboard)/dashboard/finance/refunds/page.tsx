"use client"

import {
  LineChart, Line,
  XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ReferenceLine,
  ResponsiveContainer,
} from "recharts"
import {
  AlertTriangle, CheckCircle2, Clock,
  Calendar, Building2, Layers, Download,
} from "lucide-react"

import { PageHeader }              from "@/components/layout/PageHeader"
import { ChartWrapper }            from "@/components/charts/ChartWrapper"
import { KPICard }                 from "@/components/data-display/KPICard"
import { WaterfallChart }          from "@/components/charts/WaterfallChart"
import { SankeyChart }             from "@/components/charts/SankeyChart"
import { useRefundsCancellations } from "@/hooks/useFinanceData"
import { CHART_COLORS }            from "@/lib/utils/constants"
import { cn }                      from "@/lib/utils/cn"
import type { RefundByAirlineRow } from "@/types/finance"

// ─── Airline inline bar-list — single unified view ───────────────────────────

function AirlineBarList({ rows }: { rows: RefundByAirlineRow[] }) {
  const max = Math.max(...rows.map(r => r.refundCount))
  return (
    <div className="flex flex-col gap-2.5">
      {rows.map((row) => {
        const pct = (row.refundCount / max) * 100
        const rateCls =
          row.refundRate > 18 ? 'bg-danger-bg text-danger-text'
          : row.refundRate > 12 ? 'bg-warning-bg text-warning-text'
          : 'bg-sage text-sage-mid'
        return (
          <div key={row.airline} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-xs font-medium text-forest truncate">{row.airline}</span>
            <div className="flex-1 h-5 bg-sage rounded overflow-hidden">
              <div
                className="h-full rounded transition-all"
                style={{ width: `${pct}%`, background: CHART_COLORS.danger, opacity: 0.72 }}
              />
            </div>
            <span className="w-9 shrink-0 text-right text-xs font-mono text-sage-mid">{row.refundCount}</span>
            <span className="w-16 shrink-0 text-right text-xs font-mono text-forest font-semibold">₹{row.valueLakhs.toFixed(3)}L</span>
            <span className={cn("shrink-0 text-xs font-semibold rounded-full px-2 py-0.5 w-12 text-center", rateCls)}>
              {row.refundRate.toFixed(1)}%
            </span>
          </div>
        )
      })}
      <div className="flex items-center gap-3 mt-1 pt-2 border-t border-sage-border">
        <span className="w-20 shrink-0" />
        <span className="flex-1 text-xs text-sage-muted">← Volume</span>
        <span className="w-9 shrink-0 text-right text-xs text-sage-muted">Count</span>
        <span className="w-16 shrink-0 text-right text-xs text-sage-muted">Value</span>
        <span className="w-12 shrink-0 text-center text-xs text-sage-muted">Rate%</span>
      </div>
    </div>
  )
}


// ─── Filter bar ───────────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Business Unit", icon: Building2 },
    { label: "Airline",       icon: Layers    },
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

// ─── Section C — Monthly Trend tooltip ───────────────────────────────────────

function MonthlyTooltip({ active, payload, label }: {
  active?:  boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?:   string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2.5 shadow-lg space-y-1 min-w-44">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="flex justify-between gap-4">
          <span style={{ color: p.color }}>
            {p.name === 'count' ? 'Refund Count' : 'Value (₹L)'}
          </span>
          <span className="font-mono font-semibold">
            {p.name === 'count' ? p.value.toLocaleString('en-IN') : `₹${p.value.toFixed(3)}L`}
          </span>
        </p>
      ))}
    </div>
  )
}

// ─── Section D — Airline tooltip ─────────────────────────────────────────────

function AirlineTooltip({ active, payload, label }: {
  active?:  boolean
  payload?: Array<{ value: number }>
  label?:   string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg">
      <p className="font-semibold mb-1">{label}</p>
      <p className="font-mono">{payload[0].value} refunds</p>
    </div>
  )
}

// ─── Segment card ─────────────────────────────────────────────────────────────

function SegmentCard({
  label, count, value, icon: Icon,
}: {
  label: string; count: number; value: number; icon: React.ElementType
}) {
  return (
    <div className="flex flex-col gap-1.5 bg-sage/60 rounded-xl px-4 py-3">
      <div className="flex items-center gap-1.5">
        <Icon size={13} className="text-sage-mid" />
        <p className="text-xs text-sage-mid">{label}</p>
      </div>
      <p className="text-xl font-bold font-display text-forest">{count.toLocaleString('en-IN')}</p>
      <p className="text-xs text-sage-mid font-mono">₹{value.toFixed(3)}L</p>
    </div>
  )
}

// ─── Rate badge ───────────────────────────────────────────────────────────────

function RateBadge({ rate }: { rate: number }) {
  const cls =
    rate > 18 ? 'bg-danger-bg text-danger-text'
    : rate > 12 ? 'bg-warning-bg text-warning-text'
    : 'bg-sage text-sage-mid'
  return (
    <span className={cn("inline-flex items-center text-xs font-semibold rounded-full px-2 py-0.5", cls)}>
      {rate.toFixed(1)}%
    </span>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RefundsCancellationsPage() {
  const data = useRefundsCancellations()
  const THRESHOLD = 15   // target max refund rate %

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Refunds & Cancellations"
        breadcrumb={['Finance & Refunds', 'Refunds & Cancellations']}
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

      {/* ── Section A — KPI Row — standard KPICard for consistency ──── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {data.kpis.map((kpi) => (
          <KPICard
            key={kpi.id}
            kpi={{
              id:         kpi.id,
              label:      kpi.label,
              value:      kpi.value,
              sublabel:   kpi.sublabel,
            }}
          />
        ))}
      </div>

      {/* ── Section B — Waterfall + Cancellation Sankey ───────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper
          title="Refund Waterfall"
          subtitle="Gross spend → refunds recovered → penalty → net spend"
        >
          <p className="text-xs text-sage-muted mb-3">
            ₹5.05L recovered from 3,021 cancellations · Penalty = ₹0 (data gap)
          </p>
          <WaterfallChart
            data={data.kpis.length > 0 ? [
              { name: 'Gross Air Spend',    value:  40.34, type: 'start',  label: '₹40.34L (17,429 tickets)' },
              { name: 'Refunds Recovered',  value:  -5.05, type: 'deduct', label: '−₹5.05L (3,021 refunds)' },
              { name: 'Penalty / Charges',  value:  0,     type: 'add',    label: '₹0 (PENALTY field null)' },
              { name: 'Net Air Spend',      value:  35.29, type: 'total',  label: '₹35.29L net' },
            ] : []}
            height={260}
          />
          <div className="flex items-center gap-4 mt-2 flex-wrap">
            {[
              { color: CHART_COLORS.tertiary,  label: 'Starting amount' },
              { color: CHART_COLORS.secondary, label: 'Recovered (positive)' },
              { color: CHART_COLORS.danger,    label: 'Added cost' },
              { color: CHART_COLORS.primary,   label: 'Net total' },
            ].map(l => (
              <span key={l.label} className="flex items-center gap-1 text-xs text-sage-mid">
                <span className="inline-block w-2.5 h-2.5 rounded-sm" style={{ background: l.color }} />
                {l.label}
              </span>
            ))}
          </div>
        </ChartWrapper>

        <ChartWrapper
          title="Cancellation Flow"
          subtitle="All bookings → completed / cancelled / reissued → airline → credit note outcome"
        >
          <div className="overflow-x-auto">
            <SankeyChart
              nodes={data.cancellationSankey.nodes}
              links={data.cancellationSankey.links}
              height={300}
            />
          </div>
        </ChartWrapper>
      </div>

      {/* ── Section C — Monthly Refund Trend ──────────────────────────── */}
      <ChartWrapper
        title="Monthly Refund Trend"
        subtitle="Refund count and value over time — dashed threshold at 15% target max"
      >
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data.monthly} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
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
              tickLine={false} axisLine={false} width={36}
            />
            <YAxis
              yAxisId="value"
              orientation="right"
              tickFormatter={(v) => `₹${v}L`}
              tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
              tickLine={false} axisLine={false} width={48}
            />
            <Tooltip content={<MonthlyTooltip />} />
            <Legend
              formatter={(v: string) => v === 'count' ? 'Refund Count' : 'Value (₹L)'}
              wrapperStyle={{ fontSize: 11 }}
            />
            <ReferenceLine
              yAxisId="count"
              y={THRESHOLD * 20}
              stroke={CHART_COLORS.warning}
              strokeDasharray="5 4"
              label={{ value: 'Target max', position: 'right', fontSize: 10, fill: CHART_COLORS.warning }}
            />
            <Line yAxisId="count" type="monotone" dataKey="count"      stroke={CHART_COLORS.danger}    strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            <Line yAxisId="value" type="monotone" dataKey="valueLakhs" stroke={CHART_COLORS.primary}   strokeWidth={2} dot={false} activeDot={{ r: 4 }} strokeDasharray="6 3" />
          </LineChart>
        </ResponsiveContainer>
      </ChartWrapper>

      {/* ── Section D — Refund by Airline + Segment ───────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Airline — single unified inline bar-list */}
        <ChartWrapper
          title="Refund by Airline"
          subtitle="Volume · count · value · refund rate — amber >12%, red >18%"
        >
          <AirlineBarList rows={data.byAirline} />
        </ChartWrapper>

        {/* Segment split */}
        <ChartWrapper
          title="Refund by Segment"
          subtitle="Domestic vs International refund rate trend"
        >
          <div className="grid grid-cols-2 gap-3">
            <SegmentCard label="Domestic Refunds"      count={data.bySegment.domCount}  value={data.bySegment.domValue}  icon={CheckCircle2} />
            <SegmentCard label="International Refunds" count={data.bySegment.intlCount} value={data.bySegment.intlValue} icon={AlertTriangle} />
          </div>
          <p className="mt-5 mb-2 text-xs font-medium text-sage-mid uppercase tracking-wide">Monthly Refund Rate Trend</p>
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={data.bySegment.monthly} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                tickLine={false} axisLine={false} interval={1}
              />
              <YAxis
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                tickLine={false} axisLine={false} width={36}
                domain={[10, 22]}
              />
              <Tooltip
                formatter={(v, name) => [
                  `${Number(v).toFixed(1)}%`,
                  name === 'domRate' ? 'Domestic Rate' : 'International Rate',
                ]}
                contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
                labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
                itemStyle={{ color: CHART_COLORS.tooltipText }}
              />
              <ReferenceLine y={THRESHOLD} stroke={CHART_COLORS.warning} strokeDasharray="5 4" />
              <Legend
                formatter={(v: string) => v === 'domRate' ? 'DOM Rate' : 'INT Rate'}
                wrapperStyle={{ fontSize: 11 }}
              />
              <Line type="monotone" dataKey="domRate"  stroke={CHART_COLORS.primary}  strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="intlRate" stroke={CHART_COLORS.tertiary} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* ── Section E — Refund by BU ───────────────────────────────────── */}
      <ChartWrapper
        title="Refund by Business Unit"
        subtitle="Original tickets, refund count, rate, value, penalty (₹0 — data gap), net recovery"
      >
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-xs">
            <colgroup>
              <col className="w-[22%]" />
              <col className="w-[12%]" />
              <col className="w-[12%]" />
              <col className="w-[10%]" />
              <col className="w-[12%]" />
              <col className="w-[12%]" />
              <col className="w-[12%]" />
              <col className="w-[8%]"  />
            </colgroup>
            <thead>
              <tr className="border-b border-sage-border">
                {['Business Unit','Original','Refunds','Rate','Value','Penalty','Net Recovery','Reissues'].map(h => (
                  <th key={h} className="pb-2.5 text-left text-sage-mid font-medium uppercase tracking-wide first:pl-0 last:pr-0 px-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.byBU.map((row) => (
                <tr key={row.bu} className="border-b border-sage-border/50 hover:bg-sage/30 transition-colors">
                  <td className="py-3 pl-0 pr-3 font-medium text-forest truncate">{row.bu}</td>
                  <td className="py-3 px-3 font-mono text-sage-mid">{row.originalCount.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 font-mono text-sage-mid">{row.refundCount.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3"><RateBadge rate={row.refundRate} /></td>
                  <td className="py-3 px-3 font-mono text-forest font-semibold">₹{row.valueLakhs.toFixed(3)}L</td>
                  <td className="py-3 px-3 font-mono text-sage-muted">₹{row.penaltyLakhs.toFixed(2)}</td>
                  <td className="py-3 px-3 font-mono text-forest">₹{row.netRecovery.toFixed(3)}L</td>
                  <td className="py-3 pl-3 pr-0 font-mono text-sage-mid">{row.reissueCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartWrapper>

      {/* ── Section F — Top Cancelling Travellers ─────────────────────── */}
      <ChartWrapper
        title="Top Cancelling Travellers"
        subtitle="Repeat cancellers — a behavioural compliance issue, not just finance"
      >
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-xs">
            <colgroup>
              <col className="w-[4%]"  />
              <col className="w-[22%]" />
              <col className="w-[20%]" />
              <col className="w-[11%]" />
              <col className="w-[11%]" />
              <col className="w-[14%]" />
              <col className="w-[10%]" />
              <col className="w-[8%]"  />
            </colgroup>
            <thead>
              <tr className="border-b border-sage-border">
                {['#','Traveller','Business Unit','Cancel','Rate','Value','Penalty','Corp%'].map(h => (
                  <th key={h} className="pb-2.5 text-left text-sage-mid font-medium uppercase tracking-wide first:pl-0 last:pr-0 px-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.topCancellers.map((row) => (
                <tr key={row.rank} className="border-b border-sage-border/50 hover:bg-sage/30 transition-colors">
                  <td className="py-2.5 pl-0 pr-2 font-bold text-forest">{row.rank}</td>
                  <td className="py-2.5 px-2 font-medium text-forest truncate">{row.name}</td>
                  <td className="py-2.5 px-2 text-sage-mid truncate">{row.bu}</td>
                  <td className="py-2.5 px-2 font-mono text-sage-mid">{row.cancellations}</td>
                  <td className="py-2.5 px-2"><RateBadge rate={row.cancelRate} /></td>
                  <td className="py-2.5 px-2 font-mono text-forest font-semibold">₹{row.valueLakhs.toFixed(4)}L</td>
                  <td className="py-2.5 px-2 font-mono text-sage-muted">₹{row.penaltyLakhs}</td>
                  <td className="py-2.5 pl-2 pr-0 font-mono text-sage-mid">{row.corpPct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartWrapper>
    </div>
  )
}
