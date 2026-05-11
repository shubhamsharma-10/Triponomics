"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"
import type { RoutingTypeTrendPoint } from "@/types/analytics"

interface RoutingTrendChartProps {
  data: RoutingTypeTrendPoint[]
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1 min-w-35">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="flex justify-between gap-4">
          <span style={{ color: p.color }}>{p.name === 'oneWay' ? 'One-Way' : 'Round-Trip'}</span>
          <span className="font-mono font-semibold">{p.value.toLocaleString('en-IN')}</span>
        </p>
      ))}
    </div>
  )
}

export function RoutingTrendChart({ data }: RoutingTrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barCategoryGap="40%">
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          interval={1}
        />
        <YAxis
          tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          width={32}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(v) => v === 'oneWay' ? 'One-Way' : 'Round-Trip'}
          wrapperStyle={{ fontSize: 11 }}
        />
        <Bar dataKey="oneWay"    fill={CHART_COLORS.primary}   radius={[4,4,0,0]} maxBarSize={14} />
        <Bar dataKey="roundTrip" fill={CHART_COLORS.secondary} radius={[4,4,0,0]} maxBarSize={14} />
      </BarChart>
    </ResponsiveContainer>
  )
}
