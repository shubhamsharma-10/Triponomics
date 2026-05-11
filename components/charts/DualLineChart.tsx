"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"
import type { FSCLCCPoint } from "@/types/analytics"

interface DualLineChartProps {
  data: FSCLCCPoint[]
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
          <span style={{ color: p.color }}>{p.name === 'fsc' ? 'FSC' : 'LCC'}</span>
          <span className="font-mono font-semibold">{p.value.toLocaleString('en-IN')}</span>
        </p>
      ))}
    </div>
  )
}

export function DualLineChart({ data }: DualLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          interval={1}
        />
        <YAxis
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          width={36}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(v) => v === 'fsc' ? 'FSC (Full Service)' : 'LCC (Low Cost)'}
          wrapperStyle={{ fontSize: 11 }}
        />
        <Line
          type="monotone"
          dataKey="fsc"
          stroke={CHART_COLORS.primary}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="lcc"
          stroke={CHART_COLORS.secondary}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
