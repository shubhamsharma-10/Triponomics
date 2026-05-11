'use client'
// Section B — Top Travellers sortable table with search

import { useState, useMemo } from 'react'
import { Search, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { TravellerRow } from '@/types/analytics'

interface TravellerTableProps {
  data: TravellerRow[]
}

type SortKey = keyof Pick<TravellerRow,
  'totalTrips' | 'totalSpendCr' | 'avgATP' | 'compliancePct' | 'avgAdvanceDays' | 'corpFarePct'
>

// Compliance colour pill — using brand tokens only
function CompliancePill({ value }: { value: number }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold',
      value >= 85 ? 'bg-parrot text-forest' :
      value >= 70 ? 'bg-warning/20 text-warning-text' :
                    'bg-danger-subtle text-danger-text'
    )}>
      {value}%
    </span>
  )
}

export function TravellerTable({ data }: TravellerTableProps) {
  const [search, setSearch]     = useState('')
  const [sortKey, setSortKey]   = useState<SortKey>('totalSpendCr')
  const [sortAsc, setSortAsc]   = useState(false)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return data
      .filter(r => r.name.toLowerCase().includes(q) || r.bu.toLowerCase().includes(q))
      .sort((a, b) => sortAsc ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey])
  }, [data, search, sortKey, sortAsc])

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortAsc(v => !v)
    else { setSortKey(key); setSortAsc(false) }
  }

  function SortIcon({ k }: { k: SortKey }) {
    if (k !== sortKey) return <ChevronDown size={12} className="opacity-30" />
    return sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />
  }

  const thCls = (sortable: boolean) => cn(
    'px-3 py-2.5 text-left text-xs font-semibold whitespace-nowrap select-none',
    'border-b border-sage-border text-sage-muted uppercase tracking-wide',
    sortable && 'cursor-pointer hover:text-forest'
  )

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-muted" />
        <input
          type="text"
          placeholder="Search by traveller or BU…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full max-w-sm pl-9 pr-4 py-2 text-xs rounded-xl border border-sage-border bg-sage text-forest outline-none focus:border-forest transition-colors"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className={thCls(false)}>#</th>
              <th className={thCls(false)}>Traveller</th>
              <th className={thCls(false)}>BU</th>
              <th className={thCls(false)}>Function</th>
              <th className={thCls(true)} onClick={() => toggleSort('totalTrips')}>
                <span className="inline-flex items-center gap-1">Trips <SortIcon k="totalTrips" /></span>
              </th>
              <th className={thCls(true)} onClick={() => toggleSort('totalSpendCr')}>
                <span className="inline-flex items-center gap-1">Spend (₹Cr) <SortIcon k="totalSpendCr" /></span>
              </th>
              <th className={thCls(true)} onClick={() => toggleSort('avgATP')}>
                <span className="inline-flex items-center gap-1">ATP <SortIcon k="avgATP" /></span>
              </th>
              <th className={thCls(false)}>DOM / INT</th>
              <th className={thCls(true)} onClick={() => toggleSort('corpFarePct')}>
                <span className="inline-flex items-center gap-1">Corp % <SortIcon k="corpFarePct" /></span>
              </th>
              <th className={thCls(true)} onClick={() => toggleSort('compliancePct')}>
                <span className="inline-flex items-center gap-1">Compliance <SortIcon k="compliancePct" /></span>
              </th>
              <th className={thCls(true)} onClick={() => toggleSort('avgAdvanceDays')}>
                <span className="inline-flex items-center gap-1">AP Days <SortIcon k="avgAdvanceDays" /></span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr
                key={row.rank}
                className="border-b border-sage-border/50 hover:bg-sage/50 transition-colors"
              >
                <td className="px-3 py-2.5 font-mono text-xs text-sage-muted">{row.rank}</td>
                <td className="px-3 py-2.5 font-semibold text-forest whitespace-nowrap">{row.name}</td>
                <td className="px-3 py-2.5 text-xs text-sage-mid whitespace-nowrap">{row.bu}</td>
                <td className="px-3 py-2.5 text-xs text-sage-muted">{row.buFunction}</td>
                <td className="px-3 py-2.5 font-mono text-xs text-right text-forest">{row.totalTrips}</td>
                <td className="px-3 py-2.5 font-mono text-xs text-right font-semibold text-forest">
                  ₹{row.totalSpendCr.toFixed(2)}
                </td>
                <td className="px-3 py-2.5 font-mono text-xs text-right text-sage-mid">
                  ₹{row.avgATP.toLocaleString('en-IN')}
                </td>
                <td className="px-3 py-2.5 text-xs text-right text-sage-mid">
                  {row.domTrips} / {row.intTrips}
                </td>
                <td className="px-3 py-2.5 text-xs text-right text-sage-mid font-mono">
                  {row.corpFarePct}%
                </td>
                <td className="px-3 py-2.5">
                  <CompliancePill value={row.compliancePct} />
                </td>
                <td className={cn(
                  'px-3 py-2.5 font-mono text-xs text-right',
                  row.avgAdvanceDays < 7 ? 'text-danger' : 'text-sage-mid'
                )}>
                  {row.avgAdvanceDays.toFixed(1)}d
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-sage-muted">
        Showing {filtered.length} of {data.length} travellers · Click headers to sort
      </p>
    </div>
  )
}
