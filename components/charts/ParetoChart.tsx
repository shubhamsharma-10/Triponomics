'use client'
// components/charts/ParetoChart.tsx
// Combined bar + cumulative % line (Pareto principle)
// Used by: Traveller Intelligence §C — Spend Concentration

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts'
import { CHART_COLORS } from '@/lib/utils/constants'
import type { ParetoPoint } from '@/types/analytics'

interface ParetoChartProps {
  data:   ParetoPoint[]
  height?: number
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const spend = payload.find(p => p.name === 'spend')
  const cumPct = payload.find(p => p.name === 'cumulativePct')
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1 min-w-[160px]">
      <p className="font-semibold mb-1">{label}</p>
      <p className="flex justify-between gap-4">
        <span className="text-parrot">Spend</span>
        <span className="font-mono">₹{spend?.value?.toFixed(2)}Cr</span>
      </p>
      <p className="flex justify-between gap-4">
        <span className="text-warning">Cumulative</span>
        <span className="font-mono">{cumPct?.value?.toFixed(1)}%</span>
      </p>
    </div>
  )
}

export function ParetoChart({ data, height = 240 }: ParetoChartProps) {
  const mid = Math.floor(data.length / 2)

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 4, right: 40, left: 0, bottom: 40 }}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          angle={-40}
          textAnchor="end"
          interval={0}
        />
        {/* Left Y: spend */}
        <YAxis
          yAxisId="spend"
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `₹${v}L`}
          width={40}
        />
        {/* Right Y: cumulative % */}
        <YAxis
          yAxisId="pct"
          orientation="right"
          domain={[0, 100]}
          tick={{ fontSize: 11, fill: CHART_COLORS.warning }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v}%`}
          width={36}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(v) => v === 'spend' ? 'Individual Spend (₹Cr)' : 'Cumulative % of Total'}
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
        />
        <Bar yAxisId="spend" dataKey="spend" name="spend" maxBarSize={18} radius={[4, 4, 0, 0]}>
          {data.map((_, i) => (
            <Cell
              key={i}
              fill={CHART_COLORS.primary}
              fillOpacity={0.9 - i * 0.02}
            />
          ))}
        </Bar>
        <Line
          yAxisId="pct"
          type="monotone"
          dataKey="cumulativePct"
          name="cumulativePct"
          stroke={CHART_COLORS.warning}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: CHART_COLORS.warning }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
