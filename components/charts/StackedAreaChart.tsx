"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"
import type { CorpRetailPoint } from "@/types/analytics"

interface StackedAreaChartProps {
  data: CorpRetailPoint[]
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const corp   = payload.find(p => p.name === 'corp')
  const retail = payload.find(p => p.name === 'retail')
  const total  = (corp?.value ?? 0) + (retail?.value ?? 0)
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1 min-w-37.5">
      <p className="font-semibold mb-1">{label}</p>
      <p className="flex justify-between gap-4">
        <span style={{ color: CHART_COLORS.secondary }}>Corp</span>
        <span className="font-mono font-semibold">₹{corp?.value?.toFixed(1)}Cr</span>
      </p>
      <p className="flex justify-between gap-4">
        <span style={{ color: CHART_COLORS.danger }}>Retail</span>
        <span className="font-mono font-semibold">₹{retail?.value?.toFixed(1)}Cr</span>
      </p>
      <p className="flex justify-between gap-4 border-t border-white/20 pt-1">
        <span className="text-white/70">Total</span>
        <span className="font-mono font-semibold">₹{total.toFixed(1)}Cr</span>
      </p>
    </div>
  )
}

export function StackedAreaChart({ data }: StackedAreaChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gradCorp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={CHART_COLORS.primary}   stopOpacity={0.35} />
            <stop offset="95%" stopColor={CHART_COLORS.primary}   stopOpacity={0.05} />
          </linearGradient>
          <linearGradient id="gradRetail" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={CHART_COLORS.danger}    stopOpacity={0.35} />
            <stop offset="95%" stopColor={CHART_COLORS.danger}    stopOpacity={0.05} />
          </linearGradient>
        </defs>

        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          interval={1}
        />
        <YAxis
          tickFormatter={(v) => `₹${v}Cr`}
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          width={52}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(v) => v === 'corp' ? 'Corp Fare' : 'Retail Fare'}
          wrapperStyle={{ fontSize: 11 }}
        />
        <Area
          type="monotone"
          dataKey="corp"
          stackId="fare"
          stroke={CHART_COLORS.primary}
          fill="url(#gradCorp)"
          strokeWidth={2}
          dot={false}
        />
        <Area
          type="monotone"
          dataKey="retail"
          stackId="fare"
          stroke={CHART_COLORS.danger}
          fill="url(#gradRetail)"
          strokeWidth={2}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
