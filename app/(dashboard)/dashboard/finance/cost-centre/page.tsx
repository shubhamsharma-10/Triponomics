"use client"

import { useState } from "react"
import {
  LineChart, Line,
  XAxis, YAxis, CartesianGrid,
  Tooltip, Legend,
  ResponsiveContainer,
} from "recharts"
import {
  ChevronDown, ChevronRight,
  Calendar, Building2, Layers, Download,
  Users, CreditCard, TrendingUp, Percent,
} from "lucide-react"

import { PageHeader }       from "@/components/layout/PageHeader"
import { ChartWrapper }     from "@/components/charts/ChartWrapper"
import { KPICard }          from "@/components/data-display/KPICard"
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart"
import { useCostCentre }    from "@/hooks/useFinanceData"
import { CHART_COLORS }     from "@/lib/utils/constants"
import { cn }               from "@/lib/utils/cn"
import type { CostCentreRow, ManagerRow } from "@/types/finance"

// ─── Compliance badge ─────────────────────────────────────────────────────────

function ComplianceBadge({ pct }: { pct: number }) {
  const cls =
    pct >= 90 ? 'bg-parrot text-forest'
    : pct >= 75 ? 'bg-warning-bg text-warning-text'
    : 'bg-danger-bg text-danger-text'
  return (
    <span className={cn("inline-flex items-center text-xs font-semibold rounded-full px-2 py-0.5", cls)}>
      {pct}%
    </span>
  )
}

// ─── Refund rate badge ────────────────────────────────────────────────────────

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

// ─── Filter bar ───────────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Business Unit", icon: Building2 },
    { label: "BU Function",   icon: Layers    },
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

// ─── Section B — CC Spend Table ───────────────────────────────────────────────

const CC_HEADERS = [
  'CC Code', 'Business Unit', 'Function',
  'Air Spend', 'Hotel Spend', 'Total Spend',
  'Refund Rate', 'Compliance', 'Reissues',
]

function CCTable({ rows }: { rows: CostCentreRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-fixed text-xs">
        <colgroup>
          <col className="w-[11%]" />
          <col className="w-[16%]" />
          <col className="w-[10%]" />
          <col className="w-[10%]" />
          <col className="w-[10%]" />
          <col className="w-[11%]" />
          <col className="w-[10%]" />
          <col className="w-[11%]" />
          <col className="w-[11%]" />
        </colgroup>
        <thead>
          <tr className="border-b border-sage-border">
            {CC_HEADERS.map(h => (
              <th key={h} className="pb-2.5 text-left text-sage-mid font-medium uppercase tracking-wide first:pl-0 last:pr-0 px-2">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.code} className="border-b border-sage-border/50 hover:bg-sage/30 transition-colors">
              <td className="py-3 pl-0 pr-2 font-mono font-semibold text-forest">{row.code}</td>
              <td className="py-3 px-2 text-forest truncate">{row.bu}</td>
              <td className="py-3 px-2 text-sage-mid">{row.buFunction}</td>
              <td className="py-3 px-2 font-mono text-forest">₹{row.airSpend.toFixed(2)}L</td>
              <td className="py-3 px-2 font-mono text-forest">₹{row.hotelSpend.toFixed(2)}L</td>
              <td className="py-3 px-2 font-mono font-semibold text-forest">₹{row.totalSpend.toFixed(2)}L</td>
              <td className="py-3 px-2"><RateBadge rate={row.refundRate} /></td>
              <td className="py-3 px-2"><ComplianceBadge pct={row.compliance} /></td>
              <td className="py-3 pl-2 pr-0 font-mono text-sage-mid">{row.reissues}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Section C — Multi-line CC trend tooltip ──────────────────────────────────

function TrendTooltip({ active, payload, label }: {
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
          <span style={{ color: p.color }}>{p.name}</span>
          <span className="font-mono font-semibold">₹{p.value.toFixed(3)}L</span>
        </p>
      ))}
    </div>
  )
}

// ─── Section E — Expandable Manager Row ──────────────────────────────────────

function ManagerRowItem({ mgr }: { mgr: ManagerRow }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <tr
        className="border-b border-sage-border/50 hover:bg-sage/30 cursor-pointer transition-colors"
        onClick={() => setOpen(v => !v)}
      >
        <td className="py-3 pl-0 pr-2">
          <div className="flex items-center gap-1.5">
            {open
              ? <ChevronDown size={14} className="text-sage-mid shrink-0" />
              : <ChevronRight size={14} className="text-sage-mid shrink-0" />
            }
            <span className="font-medium text-forest text-xs">{mgr.gmc}</span>
          </div>
        </td>
        <td className="py-3 px-2 text-xs font-mono text-sage-mid">{mgr.teamMembers}</td>
        <td className="py-3 px-2 text-xs font-mono font-semibold text-forest">₹{mgr.totalSpend.toFixed(2)}L</td>
        <td className="py-3 px-2 text-xs font-mono text-sage-mid">{mgr.hotelNights}</td>
        <td className="py-3 pl-2 pr-0 text-xs"><ComplianceBadge pct={mgr.compliance} /></td>
      </tr>
      {open && mgr.reports.map(r => (
        <tr key={r.name} className="border-b border-sage-border/30 bg-sage/20">
          <td className="py-2 pl-6 pr-2 text-xs text-forest">{r.name}</td>
          <td className="py-2 px-2 text-xs font-mono text-sage-mid">—</td>
          <td className="py-2 px-2 text-xs font-mono text-forest">₹{r.spend.toFixed(2)}L</td>
          <td className="py-2 px-2 text-xs font-mono text-sage-mid">{r.nights}</td>
          <td className="py-2 pl-2 pr-0 text-xs"><ComplianceBadge pct={r.compliance} /></td>
        </tr>
      ))}
    </>
  )
}

// ─── Trend line palette (top 5 CCs) ──────────────────────────────────────────

const TREND_COLORS = [
  CHART_COLORS.primary,
  CHART_COLORS.secondary,   // parrot green
  CHART_COLORS.tertiary,
  CHART_COLORS.warning,
  CHART_COLORS.danger,
] as const

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CostCentreAccountabilityPage() {
  const data = useCostCentre()

  const kpiIcons = [Users, CreditCard, TrendingUp, Percent]

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Cost Centre Accountability"
        breadcrumb={['Finance & Refunds', 'Cost Centre Accountability']}
        action={
          <div className="flex items-center gap-3">
            <FilterBar />
            <button
              type="button"
              className="flex items-center gap-2 text-sm font-medium text-sage-mid bg-white border border-sage-border rounded-xl px-4 py-2 hover:border-forest hover:text-forest transition-colors shadow-card"
            >
              <Download size={14} />
              Export CSV
            </button>
          </div>
        }
      />

      {/* ── Section A — KPI Row ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {data.kpis.map((kpi, i) => {
          const Icon = kpiIcons[i]
          return (
            <KPICard
              key={kpi.id}
              kpi={{
                id:       kpi.id,
                label:    kpi.label,
                value:    kpi.value,
                sublabel: kpi.sublabel,
              }}
            />
          )
        })}
      </div>

      {/* ── Section B — CC Spend Table ──────────────────────────────────── */}
      <ChartWrapper
        title="Cost Centre Spend Table"
        subtitle="All cost centres — sorted by total spend descending · amber refund rate >12%, red >18%"
      >
        <CCTable rows={data.table} />
      </ChartWrapper>

      {/* ── Section C — CC Bar + Monthly Trend ─────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left — horizontal bar, top 15 by total spend */}
        <ChartWrapper
          title="CC Spend Ranking"
          subtitle="Top cost centres by total spend — colour encodes compliance %"
        >
          <HorizontalBarChart
            data={data.table.map(r => ({
              name:  r.code,
              value: r.totalSpend,
              pct:   r.compliance,
            }))}
            valueFormatter={(v) => `₹${v.toFixed(2)}L`}
            height={320}
            barColor={CHART_COLORS.primary}
          />
          <div className="flex items-center gap-4 mt-3 flex-wrap">
            {[
              { cls: 'bg-parrot text-forest',            label: 'Compliance ≥ 90%' },
              { cls: 'bg-warning-bg text-warning-text',  label: '75–89%'           },
              { cls: 'bg-danger-bg text-danger-text',    label: '< 75%'            },
            ].map(l => (
              <span key={l.label} className="flex items-center gap-1.5 text-xs text-sage-mid">
                <span className={cn("inline-block w-2 h-2 rounded-full", l.cls)} />
                {l.label}
              </span>
            ))}
          </div>
        </ChartWrapper>

        {/* Right — multi-line trend for top 5 CCs */}
        <ChartWrapper
          title="Monthly Spend Trend — Top 5 CCs"
          subtitle="Spot month-on-month spikes per cost centre"
        >
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={data.trendTop5} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                tickLine={false} axisLine={false} interval={1}
              />
              <YAxis
                tickFormatter={(v) => `₹${v}L`}
                tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
                tickLine={false} axisLine={false} width={46}
              />
              <Tooltip content={<TrendTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {data.trendCodes.map((cc, i) => (
                <Line
                  key={cc}
                  type="monotone"
                  dataKey={cc}
                  stroke={TREND_COLORS[i % TREND_COLORS.length]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* ── Section D — Project Code Analysis ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project table */}
        <ChartWrapper
          title="Project Code Analysis"
          subtitle="Travel cost by project — supports client billing and budget allocation"
        >
          <div className="overflow-x-auto">
            <table className="w-full table-fixed text-xs">
              <colgroup>
                <col className="w-[22%]" />
                <col className="w-[20%]" />
                <col className="w-[10%]" />
                <col className="w-[12%]" />
                <col className="w-[12%]" />
                <col className="w-[12%]" />
                <col className="w-[12%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-sage-border">
                  {['Project Code', 'BU', 'Trips', 'Spend', 'DOM%', 'INT%', 'Refund%'].map(h => (
                    <th key={h} className="pb-2.5 text-left text-sage-mid font-medium uppercase tracking-wide first:pl-0 last:pr-0 px-2">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.projects.map(row => (
                  <tr key={row.code} className="border-b border-sage-border/50 hover:bg-sage/30 transition-colors">
                    <td className="py-2.5 pl-0 pr-2 font-mono font-semibold text-forest">{row.code}</td>
                    <td className="py-2.5 px-2 text-sage-mid truncate">{row.bu}</td>
                    <td className="py-2.5 px-2 font-mono text-sage-mid">{row.trips.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-2 font-mono font-semibold text-forest">₹{row.spend.toFixed(2)}L</td>
                    <td className="py-2.5 px-2 font-mono text-sage-mid">{row.domPct}%</td>
                    <td className="py-2.5 px-2 font-mono text-sage-mid">{row.intlPct}%</td>
                    <td className="py-2.5 pl-2 pr-0"><RateBadge rate={row.refundRate} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartWrapper>

        {/* Project bar chart — top 10 by spend */}
        <ChartWrapper
          title="Project Spend Ranking"
          subtitle="Top projects by total travel spend"
        >
          <HorizontalBarChart
            data={data.projects.map(r => ({ name: r.code, value: r.spend }))}
            valueFormatter={(v) => `₹${v.toFixed(2)}L`}
            height={300}
            barColor={CHART_COLORS.tertiary}
          />
        </ChartWrapper>
      </div>

      {/* ── Section E — Manager GMC Hierarchy ──────────────────────────── */}
      <ChartWrapper
        title="Manager Hierarchy — GMC View"
        subtitle="Hotel-data manager hierarchy · Click a row to expand direct reports · Air manager data pending"
      >
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-xs">
            <colgroup>
              <col className="w-[30%]" />
              <col className="w-[14%]" />
              <col className="w-[18%]" />
              <col className="w-[16%]" />
              <col className="w-[22%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-sage-border">
                {['Manager', 'Team', 'Total Spend', 'Hotel Nights', 'Compliance'].map(h => (
                  <th key={h} className="pb-2.5 text-left text-sage-mid font-medium uppercase tracking-wide first:pl-0 last:pr-0 px-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.managers.map(mgr => (
                <ManagerRowItem key={mgr.gmc} mgr={mgr} />
              ))}
            </tbody>
          </table>
        </div>
        {/* <p className="mt-3 text-xs text-sage-muted">
          * GMC hierarchy sourced from hotel data only — air data has no manager field. Full org hierarchy possible once EMP_ID / CONCUR_ID fields are populated.
        </p> */}
      </ChartWrapper>
    </div>
  )
}
