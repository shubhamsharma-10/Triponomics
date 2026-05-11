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
import type { DomIntMonthlyPoint } from "@/types/analytics"

interface GroupedBarChartProps {
  data: DomIntMonthlyPoint[]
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
          <span style={{ color: p.color }}>
            {p.name === 'domestic' ? 'Domestic' : 'International'}
          </span>
          <span className="font-mono font-semibold">{p.value.toLocaleString('en-IN')}</span>
        </p>
      ))}
    </div>
  )
}

export function GroupedBarChart({ data }: GroupedBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barCategoryGap="40%" barGap={2}>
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
          width={36}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(v) => v === 'domestic' ? 'Domestic' : 'International'}
          wrapperStyle={{ fontSize: 11 }}
        />
        <Bar dataKey="domestic"      fill={CHART_COLORS.primary}   radius={[4,4,0,0]} maxBarSize={10} />
        <Bar dataKey="international" fill={CHART_COLORS.secondary} radius={[4,4,0,0]} maxBarSize={10} />
      </BarChart>
    </ResponsiveContainer>
  )
}
