'use client'
// components/charts/APHistogramChart.tsx
// Advance Purchase days histogram with policy threshold reference line
// Used by: Traveller Intelligence §E Right

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts'
import { CHART_COLORS } from '@/lib/utils/constants'
import type { APBucket } from '@/types/analytics'

interface APHistogramChartProps {
  data:              APBucket[]
  policyThreshold:   number
  avgDays:           number
  height?:           number
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg">
      <p className="font-semibold mb-1">{label}</p>
      <p className="font-mono">{payload[0].value.toLocaleString('en-IN')} tickets</p>
    </div>
  )
}

export function APHistogramChart({
  data,
  policyThreshold,
  avgDays,
  height = 220,
}: APHistogramChartProps) {
  return (
    <div className="space-y-2">
      {/* Policy annotation */}
      <div className="flex flex-wrap gap-3 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-0.5 inline-block border-t-2 border-dashed border-warning" />
          <span className="text-sage-mid">Policy ({policyThreshold}d threshold)</span>
        </span>
        <span className="text-sage-muted">Avg: {avgDays}d</span>
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
          <XAxis
            dataKey="bucket"
            tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
            tickLine={false}
            axisLine={false}
            width={44}
            tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${v}`}
          />
          <Tooltip content={<CustomTooltip />} />
          {/* Policy threshold reference — sits between 4-7 and 8-14 buckets */}
          <ReferenceLine
            x="8–14 days"
            stroke={CHART_COLORS.warning}
            strokeDasharray="5 4"
            strokeWidth={1.5}
            label={{ value: `≥${policyThreshold}d`, position: 'top', fontSize: 10, fill: CHART_COLORS.warning }}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={48}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.isPolicy ? CHART_COLORS.primary : CHART_COLORS.danger}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <p className="text-xs text-sage-muted">
        <span className="inline-block w-2 h-2 rounded-sm bg-danger mr-1" />
        Below policy (red) ·
        <span className="inline-block w-2 h-2 rounded-sm bg-forest ml-2 mr-1" />
        Compliant (green)
      </p>
    </div>
  )
}
