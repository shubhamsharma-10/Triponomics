"use client"
// app/(dashboard)/dashboard/hotel/geography/page.tsx
// Hotel Analytics · Page 3.3 — Geography Intelligence

import { useState, useMemo } from "react"
import dynamic from "next/dynamic"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, LabelList,
} from "recharts"
import { Building2, Calendar, Globe, MapPin, Download, ChevronDown, ChevronRight } from "lucide-react"

import { PageHeader }   from "@/components/layout/PageHeader"
import { KPICard }      from "@/components/data-display/KPICard"
import { ChartWrapper } from "@/components/charts/ChartWrapper"
import { DonutChart }   from "@/components/charts/DonutChart"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination"
import { useHotelGeography } from "@/hooks/useHotelAnalytics"
import { CHART_COLORS }      from "@/lib/utils/constants"
import type { HotelRegionRow, HotelCityTableRow, HotelCountryARRItem } from "@/types/analytics"

// Dynamically import the map to avoid SSR issues
const ChoroplethMap = dynamic(
  () => import("@/components/charts/ChoroplethMap").then(m => m.ChoroplethMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[480px] flex items-center justify-center text-sage-muted text-sm">
        Loading map…
      </div>
    ),
  }
)

const ROWS_PER_PAGE = 9

// ─── Shared helpers ────────────────────────────────────────────────────────────

const REGION_COLORS: Record<string, string> = {
  Asia:     CHART_COLORS.primary,
  Europe:   CHART_COLORS.tertiary,
  Americas: CHART_COLORS.secondary,
  Other:    CHART_COLORS.priorYear,
}

function CorpPill({ pct }: { pct: number }) {
  const cls =
    pct >= 75 ? 'bg-parrot text-forest' :
    pct >= 60 ? 'bg-warning/20 text-warning-text' :
    'bg-danger-subtle text-danger-text'
  return (
    <span className={`inline-flex text-xs font-semibold rounded-full px-2 py-0.5 ${cls}`}>
      {pct}%
    </span>
  )
}

// ─── Filter bar ────────────────────────────────────────────────────────────────

function FilterBar() {
  const filters = [
    { label: "Date Range",    icon: Calendar  },
    { label: "Region",        icon: Globe     },
    { label: "Country",       icon: MapPin    },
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

// ─── Section D Left: Country ARR Horizontal Bar ───────────────────────────────
// Bars sorted by ARR descending · end label = "₹{arr}/n · {bookings}"

function CountryARRChart({ data }: { data: HotelCountryARRItem[] }) {
  const sorted   = [...data].sort((a, b) => b.arr - a.arr)
  const maxARR   = Math.max(...sorted.map(d => d.arr))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={sorted}
        layout="vertical"
        margin={{ top: 0, right: 140, left: 8, bottom: 0 }}
        barCategoryGap="28%"
      >
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" horizontal={false} />
        <XAxis type="number" domain={[0, maxARR * 1.15]} hide />
        <YAxis
          type="category"
          dataKey="country"
          width={120}
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          cursor={{ fill: CHART_COLORS.grid, fillOpacity: 0.4 }}
          contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
          formatter={(v: unknown) => [`₹${v as number}/night`, 'ARR']}
        />
        <Bar dataKey="arr" radius={[0, 6, 6, 0]} maxBarSize={20}>
          {sorted.map((_, i) => (
            <Cell
              key={i}
              fill={CHART_COLORS.primary}
              fillOpacity={0.85 - i * 0.06}
            />
          ))}
          {/* Annotation: ₹{arr}/n · {bookings} bookings */}
          <LabelList
            dataKey="arr"
            position="right"
            formatter={(v: unknown) => {
              const item = sorted.find(d => d.arr === (v as number))
              return item ? `₹${item.arr}/n · ${item.bookings.toLocaleString('en-IN')}` : `₹${v}/n`
            }}
            style={{ fontSize: 11, fill: CHART_COLORS.tertiary, fontFamily: 'monospace' }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

// ─── Section C: Region → Country → City Drilldown ─────────────────────────────

function DrilldownTable({ data, activeCountry }: {
  data: HotelRegionRow[]
  activeCountry: string | null
}) {
  const [expandedRegions,   setExpandedRegions]   = useState<Set<string>>(new Set(['Asia']))
  const [expandedCountries, setExpandedCountries] = useState<Set<string>>(new Set())

  function toggleRegion(r: string) {
    setExpandedRegions(prev => {
      const s = new Set(prev); s.has(r) ? s.delete(r) : s.add(r); return s
    })
  }
  function toggleCountry(k: string) {
    setExpandedCountries(prev => {
      const s = new Set(prev); s.has(k) ? s.delete(k) : s.add(k); return s
    })
  }

  const grouped = useMemo(() => {
    const map: Record<string, Record<string, HotelRegionRow[]>> = {}
    for (const row of data) {
      if (!map[row.region]) map[row.region] = {}
      if (!map[row.region][row.country]) map[row.region][row.country] = []
      map[row.region][row.country].push(row)
    }
    return map
  }, [data])

  function regionTotals(rows: HotelRegionRow[]) {
    return rows.reduce(
      (acc, r) => ({ bookings: acc.bookings + r.bookings, nights: acc.nights + r.nights, spendL: acc.spendL + r.spendL }),
      { bookings: 0, nights: 0, spendL: 0 }
    )
  }
  function countryTotals(rows: HotelRegionRow[]) {
    const t    = rows.reduce(
      (acc, r) => ({ bookings: acc.bookings + r.bookings, nights: acc.nights + r.nights, spendL: acc.spendL + r.spendL }),
      { bookings: 0, nights: 0, spendL: 0 }
    )
    const arr     = t.nights > 0 ? Math.round((t.spendL / t.nights) * 100) : 0
    const corpPct = Math.round(rows.reduce((s, r) => s + r.corpPct, 0) / rows.length)
    const avgAdv  = (rows.reduce((s, r) => s + r.avgAdvDays, 0) / rows.length).toFixed(1)
    return { ...t, arr, corpPct, avgAdv }
  }

  const TH = "text-xs font-medium text-sage-mid uppercase tracking-wide"

  return (
    <div className="overflow-x-auto">
      <table className="w-full table-fixed">
        <colgroup>
          <col className="w-[28%]" />
          <col className="w-[12%]" />
          <col className="w-[12%]" />
          <col className="w-[13%]" />
          <col className="w-[11%]" />
          <col className="w-[12%]" />
          <col className="w-[12%]" />
        </colgroup>
        <thead>
          <tr className="border-b border-sage-border">
            <th className={`${TH} text-left pb-3 pl-0 pr-3`}>Location</th>
            <th className={`${TH} text-right pb-3 px-3`}>Bookings</th>
            <th className={`${TH} text-right pb-3 px-3`}>Nights</th>
            <th className={`${TH} text-right pb-3 px-3`}>Spend</th>
            <th className={`${TH} text-right pb-3 px-3`}>ARR</th>
            <th className={`${TH} text-right pb-3 px-3`}>Corp %</th>
            <th className={`${TH} text-right pb-3 pl-3 pr-0`}>Adv Days</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(grouped).map(([region, countries]) => {
            const allRows    = Object.values(countries).flat()
            const rt         = regionTotals(allRows)
            const isExpanded = expandedRegions.has(region)
            const color      = REGION_COLORS[region] ?? CHART_COLORS.priorYear

            return (
              <>
                {/* Region header row */}
                <tr
                  key={`region-${region}`}
                  className="border-b border-sage-border/40 hover:bg-sage/30 cursor-pointer transition-colors"
                  onClick={() => toggleRegion(region)}
                >
                  <td className="py-3 pl-0 pr-3">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-5 rounded-full shrink-0" style={{ background: color }} />
                      {isExpanded
                        ? <ChevronDown size={13} className="text-sage-mid shrink-0" />
                        : <ChevronRight size={13} className="text-sage-mid shrink-0" />}
                      <span className="text-sm font-semibold text-forest">{region}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-sm font-medium">{rt.bookings.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right font-mono text-xs text-sage-mid">{rt.nights.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right font-mono text-sm font-semibold text-forest">₹{rt.spendL.toFixed(2)}L</td>
                  <td className="py-3 px-3 text-right text-xs text-sage-muted">—</td>
                  <td className="py-3 px-3 text-right text-xs text-sage-muted">—</td>
                  <td className="py-3 pl-3 pr-0 text-right text-xs text-sage-muted">—</td>
                </tr>

                {isExpanded && Object.entries(countries).map(([country, cities]) => {
                  const ct       = countryTotals(cities)
                  const cKey     = `${region}-${country}`
                  const cExp     = expandedCountries.has(cKey)
                  const isActive = activeCountry !== null && cities.some(r => r.country === activeCountry)

                  return (
                    <>
                      {/* Country row */}
                      <tr
                        key={`country-${cKey}`}
                        className={`border-b border-sage-border/30 hover:bg-sage/20 cursor-pointer transition-colors ${isActive ? 'bg-parrot/10' : ''}`}
                        onClick={() => toggleCountry(cKey)}
                      >
                        <td className="py-2.5 pl-8 pr-3">
                          <div className="flex items-center gap-2">
                            {cExp
                              ? <ChevronDown size={11} className="text-sage-mid" />
                              : <ChevronRight size={11} className="text-sage-mid" />}
                            <span className="text-xs font-medium text-forest">{country}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-xs">{ct.bookings.toLocaleString('en-IN')}</td>
                        <td className="py-2.5 px-3 text-right font-mono text-xs text-sage-mid">{ct.nights.toLocaleString('en-IN')}</td>
                        <td className="py-2.5 px-3 text-right font-mono text-xs font-semibold text-forest">₹{ct.spendL.toFixed(2)}L</td>
                        <td className="py-2.5 px-3 text-right font-mono text-xs text-sage-mid">₹{ct.arr}/n</td>
                        <td className="py-2.5 px-3 text-right"><CorpPill pct={ct.corpPct} /></td>
                        <td className="py-2.5 pl-3 pr-0 text-right font-mono text-xs text-sage-mid">{ct.avgAdv}d</td>
                      </tr>

                      {cExp && cities.map((city) => (
                        <tr key={`city-${city.city}`} className="border-b border-sage-border/20 hover:bg-sage/10 transition-colors">
                          <td className="py-2 pl-14 pr-3 text-xs text-sage-mid">{city.city}</td>
                          <td className="py-2 px-3 text-right font-mono text-xs text-sage-mid">{city.bookings.toLocaleString('en-IN')}</td>
                          <td className="py-2 px-3 text-right font-mono text-xs text-sage-muted">{city.nights.toLocaleString('en-IN')}</td>
                          <td className="py-2 px-3 text-right font-mono text-xs text-sage-mid">₹{city.spendL.toFixed(2)}L</td>
                          <td className="py-2 px-3 text-right font-mono text-xs text-sage-muted">₹{city.arr}/n</td>
                          <td className="py-2 px-3 text-right"><CorpPill pct={city.corpPct} /></td>
                          <td className="py-2 pl-3 pr-0 text-right font-mono text-xs text-sage-muted">{city.avgAdvDays}d</td>
                        </tr>
                      ))}
                    </>
                  )
                })}
              </>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

// ─── Section E: City Intelligence Table + Pagination ──────────────────────────

function CityTable({ data }: { data: HotelCityTableRow[] }) {
  const [page, setPage] = useState(1)

  const totalPages = Math.ceil(data.length / ROWS_PER_PAGE)
  const pageRows   = useMemo(
    () => data.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE),
    [data, page]
  )

  // Generate visible page numbers (always show first, last, current ±1)
  function pageNumbers(): (number | 'ellipsis')[] {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1)
    const pages: (number | 'ellipsis')[] = [1]
    if (page > 3) pages.push('ellipsis')
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i)
    if (page < totalPages - 2) pages.push('ellipsis')
    pages.push(totalPages)
    return pages
  }


  return (
    <div className="space-y-4">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-fixed">
          <colgroup>
            <col className="w-[11%]" />
            <col className="w-[14%]" />
            <col className="w-[10%]" />
            <col className="w-[9%]" />
            <col className="w-[8%]" />
            <col className="w-[9%]" />
            <col className="w-[9%]" />
            <col className="w-[13%]" />
            <col className="w-[9%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-sage-border">
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-left pl-0 pr-3">City</th>
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-left px-3">Country</th>
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-left px-3">Region</th>
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-right px-3">Bookings</th>
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-right px-3">Nights</th>
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-right px-3">Spend</th>
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-right px-3">ARR</th>
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-left px-3">Top Chain</th>
              <th className="pb-3 text-xs font-medium text-sage-mid uppercase tracking-wide text-right pl-3 pr-0">Corp %</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr key={row.city} className="border-b border-sage-border/50 hover:bg-sage/30 transition-colors">
                <td className="py-3 pl-0 pr-3 text-xs font-medium text-forest truncate">{row.city}</td>
                <td className="py-3 px-3 text-xs text-sage-mid truncate">{row.country}</td>
                <td className="py-3 px-3 text-xs">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: REGION_COLORS[row.region] ?? CHART_COLORS.priorYear }} />
                    <span className="text-sage-mid">{row.region}</span>
                  </span>
                </td>
                <td className="py-3 px-3 text-right font-mono text-xs">{row.bookings.toLocaleString('en-IN')}</td>
                <td className="py-3 px-3 text-right font-mono text-xs text-sage-mid">{row.nights.toLocaleString('en-IN')}</td>
                <td className="py-3 px-3 text-right font-mono font-semibold text-forest text-xs">₹{row.spendL.toFixed(2)}L</td>
                <td className="py-3 px-3 text-right font-mono text-xs text-sage-mid">₹{row.arr}/n</td>
                <td className="py-3 px-3 text-xs text-sage-mid truncate">{row.topChain}</td>
                <td className="py-3 pl-3 pr-0 text-right"><CorpPill pct={row.corpPct} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Row count + Pagination */}
      <div className="flex items-center justify-between pt-1">
        <p className="text-xs text-sage-muted">
          Showing {(page - 1) * ROWS_PER_PAGE + 1}–{Math.min(page * ROWS_PER_PAGE, data.length)} of {data.length} cities
        </p>

        <Pagination className="mx-0 w-auto justify-end">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => { e.preventDefault(); setPage(p => Math.max(1, p - 1)) }}
                aria-disabled={page === 1}
                className={page === 1 ? 'pointer-events-none opacity-40' : ''}
              />
            </PaginationItem>

            {pageNumbers().map((n, i) =>
              n === 'ellipsis' ? (
                <PaginationItem key={`ellipsis-${i}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={n}>
                  <PaginationLink
                    href="#"
                    isActive={page === n}
                    onClick={(e) => { e.preventDefault(); setPage(n) }}
                  >
                    {n}
                  </PaginationLink>
                </PaginationItem>
              )
            )}

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => { e.preventDefault(); setPage(p => Math.min(totalPages, p + 1)) }}
                aria-disabled={page === totalPages}
                className={page === totalPages ? 'pointer-events-none opacity-40' : ''}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HotelGeographyPage() {
  const {
    kpis, countryMap, cityBubbles, drilldown, countryARR, regionSpend, cityTable,
  } = useHotelGeography()

  const [activeCountry, setActiveCountry] = useState<string | null>(null)

  const regionDonutData = regionSpend.map(d => ({ name: d.name, value: d.spendL }))

  return (
    <div className="flex flex-col gap-6 p-6">

      <PageHeader
        title="Geography Intelligence"
        breadcrumb={['Hotel Analytics', 'Geography Intelligence']}
        action={<ExportButton />}
      />

      <FilterBar />

      {/* ── Section A: KPI Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi) => <KPICard key={kpi.id} kpi={kpi} />)}
      </div>

      {/* ── Section B: Choropleth Map ── */}
      <ChartWrapper
        title="Global Hotel Spend Map"
        subtitle="Colour intensity = total spend · amber dots = cities (size = bookings) · hover to inspect"
      >
        <ChoroplethMap
          countryData={countryMap}
          cityBubbles={cityBubbles}
          onCountryClick={(iso3) => setActiveCountry(prev => prev === iso3 ? null : iso3)}
        />
      </ChartWrapper>

      {/* ── Section C: Region Drilldown ── */}
      <ChartWrapper
        title="Region → Country → City Drilldown"
        subtitle="Click region to expand countries · click country to expand cities"
      >
        <DrilldownTable data={drilldown} activeCountry={activeCountry} />
      </ChartWrapper>

      {/* ── Section D: Country ARR + Region Donut ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper
          title="ARR by Country"
          subtitle="₹/night sorted highest · annotation shows booking count — guides per-country policy limits"
        >
          <CountryARRChart data={countryARR} />
        </ChartWrapper>

        <ChartWrapper
          title="Spend by Region"
          subtitle="Asia dominant · Europe + Americas are high ARR markets"
        >
          <DonutChart
            data={regionDonutData}
            label="Total Spend"
            valueFormatter={(v) => `₹${v.toFixed(1)}L`}
            colors={[CHART_COLORS.primary, CHART_COLORS.tertiary, CHART_COLORS.secondary, CHART_COLORS.priorYear]}
            ringHeight={200}
          />
        </ChartWrapper>
      </div>

      {/* ── Section E: City Intelligence Table ── */}
      <ChartWrapper
        title="City Intelligence"
        subtitle="Top cities · 9 per page · ARR + corp compliance per city"
      >
        <CityTable data={cityTable} />
      </ChartWrapper>

    </div>
  )
}
