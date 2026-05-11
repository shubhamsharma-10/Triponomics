"use client"

import { Fragment, type CSSProperties } from "react"
import type { ATPHeatmapData } from "@/types/analytics"

interface ATPHeatmapProps {
  data: ATPHeatmapData
}

function getAtpStyle(atp: number | null): CSSProperties {
  if (atp === null) return { backgroundColor: '#DDE8D8', color: '#8FA89F' }
  if (atp <= 45000)  return { backgroundColor: '#BCF49D', color: '#1F4842' }
  if (atp <= 65000)  return { backgroundColor: '#D4EDBC', color: '#1F4842' }
  if (atp <= 80000)  return { backgroundColor: '#FBBF24', color: '#92400E' }
  if (atp <= 110000) return { backgroundColor: '#FB923C', color: '#7C2D12' }
  return                    { backgroundColor: '#F87171', color: '#7F1D1D' }
}

function formatATP(atp: number | null): string {
  if (atp === null) return '—'
  return `₹${Math.round(atp / 1000)}K`
}

const LEGEND = [
  { label: '≤₹45K',    bg: '#BCF49D', color: '#1F4842' },
  { label: '₹45–65K',  bg: '#D4EDBC', color: '#1F4842' },
  { label: '₹65–80K',  bg: '#FBBF24', color: '#92400E' },
  { label: '₹80–110K', bg: '#FB923C', color: '#7C2D12' },
  { label: '>₹110K',   bg: '#F87171', color: '#7F1D1D' },
]

export function ATPHeatmap({ data }: ATPHeatmapProps) {
  const { origins, destinations, cells } = data

  function getCell(origin: string, dest: string) {
    return cells.find(c => c.origin === origin && c.dest === dest)
  }

  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-full">
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `auto repeat(${destinations.length}, minmax(58px, 1fr))` }}
        >
          {/* Header row */}
          <div />
          {destinations.map((dest) => (
            <div key={dest} className="text-center text-xs font-semibold text-sage-mid pb-1">
              {dest}
            </div>
          ))}

          {/* Data rows */}
          {origins.map((origin) => (
            <Fragment key={origin}>
              <div className="flex items-center justify-end pr-2 text-xs font-semibold text-sage-mid whitespace-nowrap">
                {origin}
              </div>
              {destinations.map((dest) => {
                const atp    = getCell(origin, dest)?.atp ?? null
                const isSelf = origin === dest
                const style  = getAtpStyle(isSelf ? null : atp)
                return (
                  <div
                    key={dest}
                    className="rounded-lg flex items-center justify-center py-2.5 text-xs font-mono font-semibold cursor-default"
                    style={style}
                    title={
                      isSelf ? undefined
                      : atp !== null
                        ? `${origin} → ${dest}: ₹${atp.toLocaleString('en-IN')}`
                        : `${origin} → ${dest}: No route`
                    }
                  >
                    {isSelf ? '—' : formatATP(atp)}
                  </div>
                )
              })}
            </Fragment>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 mt-4 text-xs flex-wrap">
          <span className="text-sage-muted font-medium">ATP range:</span>
          {LEGEND.map(({ label, bg, color }) => (
            <span key={label} className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded" style={{ backgroundColor: bg }} />
              <span style={{ color }}>{label}</span>
            </span>
          ))}
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded" style={{ backgroundColor: '#DDE8D8' }} />
            <span className="text-sage-muted">No route</span>
          </span>
        </div>
      </div>
    </div>
  )
}
