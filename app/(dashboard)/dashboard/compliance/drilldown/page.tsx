"use client"

import { useState } from "react"
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell,
} from "recharts"

import { PageHeader }            from "@/components/layout/PageHeader"
import { ChartWrapper }          from "@/components/charts/ChartWrapper"
import { KPICard }               from "@/components/data-display/KPICard"
import { HorizontalBarChart }    from "@/components/charts/HorizontalBarChart"
import { useViolationDrilldown } from "@/hooks/useComplianceData"
import { CHART_COLORS }          from "@/lib/utils/constants"
import { cn }                    from "@/lib/utils/cn"
import type {
  LastMinuteTabData,
  NonPreferredTabData,
  PremiumClassTabData,
  OffPolicyHotelTabData,
  DrilldownKPI,
} from "@/types/compliance"

// ─── Tab config ───────────────────────────────────────────────────────────────

type TabKey = 'last-minute' | 'non-preferred' | 'premium-class' | 'hotel'

const TABS: Array<{ key: TabKey; label: string; badge?: string }> = [
  { key: 'last-minute',   label: 'Last-Minute Booking',   badge: '6,202' },
  { key: 'non-preferred', label: 'Non-Preferred Airline',  badge: '3,792' },
  { key: 'premium-class', label: 'Premium Class',          badge: '1,066' },
  { key: 'hotel',         label: 'Off-Policy Hotel',       badge: '2,637' },
]

// ─── Shared helpers ───────────────────────────────────────────────────────────

function DarkTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color?: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2.5 shadow-lg space-y-1.5 min-w-36">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            {p.color && <span className="inline-block w-2 h-2 rounded-full" style={{ background: p.color }} />}
            <span className="text-white/80 capitalize">{p.name.replace(/([A-Z])/g, ' $1')}</span>
          </span>
          <span className="font-mono font-semibold">{typeof p.value === 'number' && p.value > 100 ? p.value.toLocaleString('en-IN') : `${p.value}`}</span>
        </p>
      ))}
    </div>
  )
}

function SectionTable({ headers, rows }: { headers: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-sage-border">
            {headers.map(h => (
              <th key={h} className="pb-2.5 pt-0.5 text-left text-sage-mid font-medium uppercase tracking-wide px-2 first:pl-0 last:pr-0">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i} className={cn("hover:bg-sage/30 transition-colors", i < rows.length - 1 && "border-b border-sage-border/50")}>
              {cells.map((cell, j) => (
                <td key={j} className="py-2.5 px-2 first:pl-0 last:pr-0">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function KPIRow({ kpis }: { kpis: DrilldownKPI[] }) {
  const cols = kpis.length === 5 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-4'
  return (
    <div className={cn("grid gap-4", cols)}>
      {kpis.map(k => (
        <KPICard key={k.id} kpi={{ id: k.id, label: k.label, value: k.value, sublabel: k.sublabel, delta: k.delta }} />
      ))}
    </div>
  )
}

// ─── Tab 1 — Last-Minute Booking ─────────────────────────────────────────────

function LastMinuteTab({ data }: { data: LastMinuteTabData }) {
  return (
    <div className="flex flex-col gap-6">
      <KPIRow kpis={data.kpis} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Last-Minute % — Monthly Trend" subtitle="% of trips booked ≤ 3 days in advance">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data.monthlyTrend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
              <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={36} domain={[28, 40]} />
              <Tooltip content={<DarkTooltip />} />
              <Line type="monotone" dataKey="pct" stroke={CHART_COLORS.danger} strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} name="Last-Minute %" />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Last-Minute Trips by BU" subtitle="Count of ≤3-day bookings per business unit">
          <HorizontalBarChart
            data={data.byBU}
            valueFormatter={v => v.toLocaleString('en-IN')}
            barColor={CHART_COLORS.danger}
            height={220}
          />
        </ChartWrapper>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Top Routes by Last-Minute Count" subtitle="Routes with highest volume of ≤3-day bookings">
          <HorizontalBarChart
            data={data.byRoute.slice(0, 8)}
            valueFormatter={v => v.toLocaleString('en-IN')}
            barColor={CHART_COLORS.warning}
            height={260}
          />
        </ChartWrapper>

        <ChartWrapper title="Avg Fare by Advance Purchase Window" subtitle="Later booking = higher average fare">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.costByBucket} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} layout="vertical">
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" horizontal={false} />
              <XAxis type="number" tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="bucket" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={64} />
              <Tooltip content={<DarkTooltip />} />
              <Bar dataKey="avgFare" name="Avg Fare" radius={[0, 4, 4, 0]}>
                {data.costByBucket.map((d, i) => (
                  <Cell key={i} fill={i === 0 ? CHART_COLORS.danger : i === 1 ? CHART_COLORS.warning : CHART_COLORS.primary} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      <ChartWrapper title="Top Last-Minute Offenders" subtitle="Travellers with highest frequency of ≤3-day bookings">
        <SectionTable
          headers={['Traveller', 'Business Unit', 'LM Trips', 'Avg AP Days', 'Cost Premium']}
          rows={data.topOffenders.map(r => [
            <span className="font-medium text-forest">{r.name}</span>,
            <span className="text-sage-mid">{r.bu}</span>,
            <span className="font-mono font-semibold text-danger-text">{r.trips}</span>,
            <span className="font-mono text-sage-mid">{r.avgAP}d</span>,
            <span className="font-mono font-semibold text-warning-text">{r.premium}</span>,
          ])}
        />
      </ChartWrapper>
    </div>
  )
}

// ─── Tab 2 — Non-Preferred Airline ───────────────────────────────────────────

function UtilizationGauge({ value, target }: { value: number; target: number }) {
  const r = 60
  const circ = Math.PI * r
  const offset = circ * (1 - value / 100)
  const targetOffset = circ * (1 - target / 100)
  return (
    <div className="flex flex-col items-center justify-center py-4 gap-2">
      <svg width="160" height="90" viewBox="-10 0 180 90">
        <path d={`M 0 80 A 60 60 0 0 1 120 80`} fill="none" stroke={CHART_COLORS.grid} strokeWidth="12" strokeLinecap="round" />
        <path
          d={`M 0 80 A 60 60 0 0 1 120 80`}
          fill="none" stroke={value >= target ? CHART_COLORS.primary : CHART_COLORS.warning}
          strokeWidth="12" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transform: 'rotate(180deg) translateX(-120px)', transformOrigin: '60px 80px' }}
        />
        <text x="60" y="72" textAnchor="middle" fontSize="22" fontWeight="700" fill={CHART_COLORS.primary}>{value}%</text>
        <text x="60" y="86" textAnchor="middle" fontSize="10" fill={CHART_COLORS.tertiary}>Preferred</text>
      </svg>
      <div className="flex items-center gap-1.5 text-xs text-sage-mid">
        <span className="w-2 h-2 rounded-full bg-warning inline-block" />
        Target: {target}%
      </div>
    </div>
  )
}

function NonPreferredTab({ data }: { data: NonPreferredTabData }) {
  return (
    <div className="flex flex-col gap-6">
      <KPIRow kpis={data.kpis} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Preferred Airline Utilization" subtitle="Corp-contracted vs retail fare usage — target 85%">
          <UtilizationGauge value={data.preferredPct} target={data.targetPct} />
          <div className="mt-2 space-y-2">
            {data.byBU.map(b => {
              const total = data.byBU.reduce((s, x) => s + x.value, 0)
              const pct = Math.round(b.value / total * 100)
              return (
                <div key={b.name} className="flex items-center gap-2 text-xs">
                  <span className="text-sage-mid w-40 truncate">{b.name}</span>
                  <div className="flex-1 h-2 bg-sage/40 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: CHART_COLORS.warning }} />
                  </div>
                  <span className="font-mono text-sage-mid w-8 text-right">{b.value.toLocaleString('en-IN')}</span>
                </div>
              )
            })}
          </div>
        </ChartWrapper>

        <ChartWrapper title="Preferred Utilization — Monthly Trend" subtitle="% of trips on contracted airline fares">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data.monthlyTrend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
              <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={36} domain={[76, 88]} />
              <Tooltip content={<DarkTooltip />} />
              <Line type="monotone" dataKey="pct" stroke={CHART_COLORS.primary} strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} name="Preferred %" />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      <ChartWrapper title="Corp vs Retail Bookings by Airline" subtitle="Contracted (Corp) vs non-contracted (Retail) fare split">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data.byAirline} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="airline" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={44} />
            <Tooltip content={<DarkTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="corp"   name="Corp (Preferred)" fill={CHART_COLORS.primary}  radius={[4, 4, 0, 0]} />
            <Bar dataKey="retail" name="Retail"           fill={CHART_COLORS.warning}  radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <ChartWrapper title="Non-Preferred Booking Detail" subtitle="Travellers using retail fares on contracted routes">
        <SectionTable
          headers={['Traveller', 'Airline', 'Route', 'Retail Fare', 'Corp Rate', 'Excess']}
          rows={data.detailTable.map(r => [
            <span className="font-medium text-forest">{r.name}</span>,
            <span className="text-sage-mid">{r.airline}</span>,
            <span className="font-mono text-sage-mid">{r.route}</span>,
            <span className="font-mono text-danger-text">{r.retail}</span>,
            <span className="font-mono text-forest">{r.corp}</span>,
            <span className="font-mono font-semibold text-warning-text">{r.delta}</span>,
          ])}
        />
      </ChartWrapper>
    </div>
  )
}

// ─── Tab 3 — Premium Class ───────────────────────────────────────────────────

function PremiumClassTab({ data }: { data: PremiumClassTabData }) {
  return (
    <div className="flex flex-col gap-6">
      <KPIRow kpis={data.kpis} />

      <ChartWrapper title="Class Mix — Monthly Trend" subtitle="Economy vs Business vs First vs Premium Economy trip counts">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data.classTrend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <defs>
              {[
                { id: 'gc-eco',  color: CHART_COLORS.primary   },
                { id: 'gc-biz',  color: CHART_COLORS.danger    },
                { id: 'gc-fst',  color: CHART_COLORS.warning   },
                { id: 'gc-prm',  color: CHART_COLORS.tertiary  },
              ].map(g => (
                <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={g.color} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={g.color} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
            <YAxis tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={44} />
            <Tooltip content={<DarkTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Area type="monotone" dataKey="business"   name="Business"      stroke={CHART_COLORS.danger}   fill="url(#gc-biz)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="premiumEco" name="Premium Eco"   stroke={CHART_COLORS.tertiary} fill="url(#gc-prm)" strokeWidth={1.5} dot={false} />
            <Area type="monotone" dataKey="first"      name="First Class"   stroke={CHART_COLORS.warning}  fill="url(#gc-fst)" strokeWidth={1.5} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Business Class by BU" subtitle="Count of business class trips per business unit">
          <HorizontalBarChart
            data={data.byBU}
            valueFormatter={v => v.toLocaleString('en-IN')}
            barColor={CHART_COLORS.danger}
            height={220}
          />
        </ChartWrapper>

        <ChartWrapper title="Business Class by Route" subtitle="Top routes with business class bookings">
          <HorizontalBarChart
            data={data.byRoute}
            valueFormatter={v => v.toLocaleString('en-IN')}
            barColor={CHART_COLORS.tertiary}
            height={220}
          />
        </ChartWrapper>
      </div>

      <ChartWrapper title="Economy vs Business ATP by Route" subtitle="Average ticket price comparison — business class premium factor">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data.atpComparison} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="route" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={44} />
            <Tooltip content={<DarkTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="economy"  name="Economy ATP"  fill={CHART_COLORS.primary} radius={[4, 4, 0, 0]} />
            <Bar dataKey="business" name="Business ATP" fill={CHART_COLORS.danger}  radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <ChartWrapper title="Top Business Class Travellers" subtitle="Travellers with highest business class trip frequency">
        <SectionTable
          headers={['Traveller', 'Business Unit', 'Business Trips', 'First Class', 'Total Spend']}
          rows={data.byTraveller.map(r => [
            <span className="font-medium text-forest">{r.name}</span>,
            <span className="text-sage-mid">{r.bu}</span>,
            <span className="font-mono font-semibold text-danger-text">{r.business}</span>,
            <span className="font-mono text-sage-mid">{r.first}</span>,
            <span className="font-mono font-semibold text-forest">{r.spend}</span>,
          ])}
        />
      </ChartWrapper>
    </div>
  )
}

// ─── Tab 4 — Off-Policy Hotel ─────────────────────────────────────────────────

function OffPolicyHotelTab({ data }: { data: OffPolicyHotelTabData }) {
  return (
    <div className="flex flex-col gap-6">
      <KPIRow kpis={data.kpis} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Corp vs Retail Hotel — Monthly" subtitle="Monthly booking volume by rate type">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data.corpRetailTrend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
              <YAxis tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={36} />
              <Tooltip content={<DarkTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="corp"   name="Corp Rate"   stroke={CHART_COLORS.primary} strokeWidth={2} dot={false} activeDot={{ r: 3 }} />
              <Line type="monotone" dataKey="retail" name="Retail Rate" stroke={CHART_COLORS.danger}  strokeWidth={2} dot={false} activeDot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Online vs Offline Bookings — Monthly" subtitle="Booking channel split (ONLINE = TMC/portal, OFFLINE = direct)">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data.bookingModeTrend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} interval={1} />
              <YAxis tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }} tickLine={false} axisLine={false} width={36} />
              <Tooltip content={<DarkTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="online"  name="Online"  stroke={CHART_COLORS.primary}  strokeWidth={2} dot={false} activeDot={{ r: 3 }} />
              <Line type="monotone" dataKey="offline" name="Offline" stroke={CHART_COLORS.quaternary} strokeWidth={2} dot={false} activeDot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Retail Hotel Bookings by BU" subtitle="BU-level retail hotel booking counts">
          <HorizontalBarChart
            data={data.byBU}
            valueFormatter={v => `${v}%`}
            barColor={CHART_COLORS.warning}
            height={200}
          />
        </ChartWrapper>

        <ChartWrapper title="Retail Hotel Bookings by City" subtitle="Top cities with non-contracted hotel stays">
          <HorizontalBarChart
            data={data.byCity}
            valueFormatter={v => v.toLocaleString('en-IN')}
            barColor={CHART_COLORS.tertiary}
            height={200}
          />
        </ChartWrapper>
      </div>

      <ChartWrapper title="Off-Policy Hotel Detail" subtitle="Properties with highest retail booking share">
        <SectionTable
          headers={['Property', 'City', 'Retail', 'Corp', 'Retail %', 'ARR']}
          rows={data.hotelTable.map(r => [
            <span className="font-medium text-forest">{r.property}</span>,
            <span className="text-sage-mid">{r.city}</span>,
            <span className="font-mono text-danger-text">{r.retail}</span>,
            <span className="font-mono text-forest">{r.corp}</span>,
            <span className="font-mono font-semibold text-warning-text">{r.retailPct.toFixed(1)}%</span>,
            <span className="font-mono text-sage-mid">{r.arr}</span>,
          ])}
        />
      </ChartWrapper>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ViolationDrilldownPage() {
  const [active, setActive] = useState<TabKey>('last-minute')
  const data = useViolationDrilldown()

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Violation Drilldown"
        breadcrumb={['Compliance & Risk', 'Violation Drilldown']}
      />

      {/* ── Tab bar ── */}
      <div className="flex gap-1 bg-sage/40 rounded-2xl p-1">
        {TABS.map(t => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActive(t.key)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 text-xs font-medium rounded-xl px-3 py-2.5 transition-all",
              active === t.key
                ? "bg-white text-forest shadow-card font-semibold"
                : "text-sage-mid hover:text-forest hover:bg-white/50"
            )}
          >
            {t.label}
            {t.badge && (
              <span className={cn(
                "text-[10px] font-mono px-1.5 py-0.5 rounded-full",
                active === t.key ? "bg-danger-bg text-danger-text" : "bg-sage text-sage-mid"
              )}>
                {t.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}
      {active === 'last-minute'   && <LastMinuteTab   data={data.lastMinute}     />}
      {active === 'non-preferred' && <NonPreferredTab  data={data.nonPreferred}   />}
      {active === 'premium-class' && <PremiumClassTab  data={data.premiumClass}   />}
      {active === 'hotel'         && <OffPolicyHotelTab data={data.offPolicyHotel} />}
    </div>
  )
}
