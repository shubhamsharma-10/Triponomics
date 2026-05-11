'use client'
// components/charts/FrequencyHistogram.tsx
// Vertical bar histogram for trip frequency distribution
// Used by: Traveller Intelligence §C Right

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { CHART_COLORS } from '@/lib/utils/constants'
import type { FrequencyBucket } from '@/types/analytics'

interface FrequencyHistogramProps {
  data:    FrequencyBucket[]
  height?: number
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
      <p className="font-mono">{payload[0].value.toLocaleString('en-IN')} travellers</p>
    </div>
  )
}

export function FrequencyHistogram({ data, height = 220 }: FrequencyHistogramProps) {
  const max = Math.max(...data.map(d => d.count))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="bucket"
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          width={40}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={40}>
          {data.map((entry, i) => (
            <Cell
              key={i}
              // Highlight frequent flyers (>10 trips = buckets 11-20, 21-50, 51-100, 101+)
              fill={i >= 3 ? CHART_COLORS.primary : CHART_COLORS.tertiary}
              fillOpacity={0.8 + (entry.count / max) * 0.2}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
