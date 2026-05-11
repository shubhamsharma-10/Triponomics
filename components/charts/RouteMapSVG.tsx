"use client"

import { useState } from "react"
import type { RouteArc } from "@/types/analytics"

// City positions in SVG viewBox 0 0 520 420 — loosely geographic (India + intl)
const CITIES: Record<string, { x: number; y: number }> = {
  DEL: { x: 186, y: 125 },
  BOM: { x: 122, y: 255 },
  MAA: { x: 248, y: 328 },
  BLR: { x: 195, y: 348 },
  HYD: { x: 215, y: 278 },
  PNQ: { x: 148, y: 278 },
  CCU: { x: 342, y: 206 },
  AMD: { x: 105, y: 196 },
  COK: { x: 168, y: 385 },
  SIN: { x: 492, y: 345 },
  DXB: { x:  30, y: 170 },
  LHR: { x:  30, y:  38 },
}

// dy offsets for city labels to prevent overlap
const LABEL_DY: Record<string, number> = {
  COK:  14,    // below dot — too close to bottom edge
  SIN: -10,
  LHR: -10,
  DXB: -10,
}

const DOM_COLOR = '#1F4842'
const INT_COLOR = '#FBBF24'

function getBezierPath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy)
  if (len < 1) return `M ${x1} ${y1} L ${x2} ${y2}`
  const offset = len * 0.22
  const cx = mx - (dy / len) * offset
  const cy = my + (dx / len) * offset
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`
}

interface RouteMapSVGProps {
  arcs: RouteArc[]
}

export function RouteMapSVG({ arcs }: RouteMapSVGProps) {
  const [filter, setFilter]         = useState<'all' | 'DOM' | 'INT'>('all')
  const [hoveredArc, setHoveredArc] = useState<RouteArc | null>(null)
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null)

  const maxTrips    = Math.max(...arcs.map(a => a.trips))
  const visibleArcs = filter === 'all' ? arcs : arcs.filter(a => a.segment === filter)

  return (
    <div className="flex flex-col gap-3">
      {/* Controls */}
      <div className="flex items-center gap-2 flex-wrap">
        {(['all', 'DOM', 'INT'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
              filter === f
                ? 'bg-forest text-white border-forest'
                : 'bg-white text-sage-mid border-sage-border hover:border-forest hover:text-forest'
            }`}
          >
            {f === 'all' ? 'All Routes' : f === 'DOM' ? 'Domestic' : 'International'}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-4 text-xs text-sage-mid">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-5 h-0.5 rounded-full" style={{ backgroundColor: DOM_COLOR }} />
            Domestic
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-5 h-0.5 rounded-full" style={{ backgroundColor: INT_COLOR }} />
            International
          </span>
          <span className="text-sage-muted">Arc thickness = trip volume</span>
        </div>
      </div>

      {/* Map container */}
      <div
        className="relative rounded-xl bg-sage border border-sage-border overflow-hidden"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
        }}
        onMouseLeave={() => { setHoveredArc(null); setTooltipPos(null) }}
      >
        <svg viewBox="0 0 520 420" className="w-full" style={{ height: 340 }}>
          {/* Arcs */}
          {visibleArcs.map((arc) => {
            const from = CITIES[arc.origin]
            const to   = CITIES[arc.dest]
            if (!from || !to) return null
            const isHovered = hoveredArc?.id === arc.id
            const color     = arc.segment === 'DOM' ? DOM_COLOR : INT_COLOR
            const strokeW   = 1 + (arc.trips / maxTrips) * 5
            return (
              <path
                key={arc.id}
                d={getBezierPath(from.x, from.y, to.x, to.y)}
                fill="none"
                stroke={color}
                strokeWidth={isHovered ? strokeW + 1.5 : strokeW}
                strokeOpacity={isHovered ? 1 : 0.5}
                strokeLinecap="round"
                style={{ cursor: 'pointer', transition: 'stroke-opacity 0.15s, stroke-width 0.15s' }}
                onMouseEnter={() => setHoveredArc(arc)}
                onMouseLeave={() => setHoveredArc(null)}
              />
            )
          })}

          {/* City dots + labels */}
          {Object.entries(CITIES).map(([code, city]) => (
            <g key={code}>
              <circle
                cx={city.x} cy={city.y} r={5}
                fill="#FFFFFF"
                stroke="#1F4842"
                strokeWidth={2}
              />
              <text
                x={city.x}
                y={city.y + (LABEL_DY[code] ?? -10)}
                textAnchor="middle"
                fontSize={9}
                fontWeight={600}
                fill="#1F4842"
                fontFamily="DM Sans, sans-serif"
              >
                {code}
              </text>
            </g>
          ))}
        </svg>

        {/* Hover tooltip */}
        {hoveredArc && tooltipPos && (
          <div
            className="absolute pointer-events-none bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg z-10 whitespace-nowrap"
            style={{
              left: tooltipPos.x + 14,
              top:  tooltipPos.y - 16,
              transform: tooltipPos.x > 380 ? 'translateX(-110%)' : undefined,
            }}
          >
            <p className="font-semibold">{hoveredArc.origin} ↔ {hoveredArc.dest}</p>
            <p className="text-white/70 mt-0.5">
              {hoveredArc.trips.toLocaleString('en-IN')} trips &nbsp;·&nbsp;
              {hoveredArc.segment === 'DOM' ? 'Domestic' : 'International'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
