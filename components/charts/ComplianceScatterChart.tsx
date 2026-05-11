'use client'
// components/charts/ComplianceScatterChart.tsx
// Bubble scatter: X = avg advance days, Y = total spend, size = trips, color = corp%
// Used by: Traveller Intelligence §D — Compliance Panel
//
// Recharts ScatterChart note:
//   - 'use client' required (DOM manipulation via Recharts internals)
//   - All rendering inside the JSX tree, no useEffect needed

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from 'recharts'
import { CHART_COLORS } from '@/lib/utils/constants'
import type { ComplianceBubble } from '@/types/analytics'

interface ComplianceScatterChartProps {
  data:              ComplianceBubble[]
  policyThreshold:   number   // vertical reference line (X = policy days)
  height?:           number
}

// Colour encoding for corp fare % — must return hex string for SVG Cell fill prop
function corpColor(pct: number): string {
  if (pct >= 85) return CHART_COLORS.primary    // forest green  — excellent
  if (pct >= 70) return CHART_COLORS.warning     // amber         — needs attention
  return CHART_COLORS.danger                     // red           — non-compliant
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: any[] }) {
  if (!active || !payload?.length) return null
  const d: ComplianceBubble = payload[0]?.payload
  if (!d) return null
  const colorCls = d.corpFarePct >= 85 ? 'text-parrot'
    : d.corpFarePct >= 70 ? 'text-warning'
    : 'text-danger'
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2.5 shadow-lg space-y-1 min-w-[180px]">
      <p className="font-semibold">{d.name}</p>
      <p className="text-white/60 text-[11px]">{d.bu}</p>
      <div className="border-t border-white/20 pt-1 space-y-0.5">
        <p className="flex justify-between gap-4">
          <span>Trips</span>
          <span className="font-mono">{d.trips}</span>
        </p>
        <p className="flex justify-between gap-4">
          <span>Spend</span>
          <span className="font-mono">₹{d.totalSpendCr.toFixed(2)}Cr</span>
        </p>
        <p className="flex justify-between gap-4">
          <span>Avg AP days</span>
          <span className="font-mono">{d.avgAdvanceDays.toFixed(1)}d</span>
        </p>
        <p className="flex justify-between gap-4">
          <span>Corp fare</span>
          <span className={`font-mono ${colorCls}`}>{d.corpFarePct}%</span>
        </p>
      </div>
    </div>
  )
}

export function ComplianceScatterChart({
  data,
  policyThreshold,
  height = 320,
}: ComplianceScatterChartProps) {
  return (
    <div className="space-y-3">
      {/* Quadrant legend */}
      <div className="flex flex-wrap gap-3 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-danger inline-block" />
          <span className="text-sage-mid">Non-compliant (&lt;70% corp)</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-warning inline-block" />
          <span className="text-sage-mid">Needs attention (70–84%)</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-forest inline-block" />
          <span className="text-sage-mid">Compliant (≥85%)</span>
        </span>
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <ScatterChart margin={{ top: 8, right: 24, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" />
          <XAxis
            type="number"
            dataKey="avgAdvanceDays"
            name="Avg AP Days"
            domain={[0, 16]}
            label={{ value: 'Avg Advance Days', position: 'insideBottom', offset: -4, fontSize: 11, fill: CHART_COLORS.tertiary }}
            tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            type="number"
            dataKey="totalSpendCr"
            name="Total Spend"
            domain={[0, 1.0]}
            tickFormatter={(v) => `₹${v.toFixed(1)}Cr`}
            tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
            tickLine={false}
            axisLine={false}
            width={60}
          />
          {/* Bubble size proportional to trip count */}
          <ZAxis dataKey="trips" range={[60, 600]} />
          <Tooltip content={<CustomTooltip />} />

          {/* Policy threshold vertical line */}
          <ReferenceLine
            x={policyThreshold}
            stroke={CHART_COLORS.warning}
            strokeDasharray="5 4"
            strokeWidth={1.5}
            label={{
              value: `Policy: ${policyThreshold}d`,
              position: 'top',
              fontSize: 10,
              fill: CHART_COLORS.warning,
            }}
          />

          <Scatter data={data} fillOpacity={0.85}>
            {data.map((entry, i) => (
              <Cell key={i} fill={corpColor(entry.corpFarePct)} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
}
