"use client"

import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"
import type { MonthlySpendPoint } from "@/types/analytics"

interface AreaSpendChartProps {
  data: MonthlySpendPoint[]
}

function tickFmt(v: number) {
  return `₹${v}Cr`
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const dom   = payload.find(p => p.name === 'domestic')
  const intl  = payload.find(p => p.name === 'international')
  const prior = payload.find(p => p.name === 'priorYear')
  const total = (dom?.value ?? 0) + (intl?.value ?? 0)
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1 min-w-[160px]">
      <p className="font-semibold mb-1">{label}</p>
      <p>DOM <span className="font-mono">₹{dom?.value?.toFixed(1)}Cr</span></p>
      <p>INT <span className="font-mono">₹{intl?.value?.toFixed(1)}Cr</span></p>
      <p className="border-t border-white/20 pt-1 font-semibold">
        Total <span className="font-mono">₹{total.toFixed(1)}Cr</span>
      </p>
      {prior && (
        <p className="text-white/60">
          Prior yr <span className="font-mono">₹{prior.value?.toFixed(1)}Cr</span>
        </p>
      )}
    </div>
  )
}

export function AreaSpendChart({ data }: AreaSpendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gradDom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={CHART_COLORS.primary}   stopOpacity={0.25} />
            <stop offset="95%" stopColor={CHART_COLORS.primary}   stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="gradInt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={CHART_COLORS.secondary} stopOpacity={0.40} />
            <stop offset="95%" stopColor={CHART_COLORS.secondary} stopOpacity={0.02} />
          </linearGradient>
        </defs>

        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />

        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: '#8FA89F' }}
          tickLine={false}
          axisLine={false}
          interval={1}
        />
        <YAxis
          tickFormatter={tickFmt}
          tick={{ fontSize: 11, fill: '#8FA89F' }}
          tickLine={false}
          axisLine={false}
          width={52}
        />

        <Tooltip content={<CustomTooltip />} />

        <Legend
          formatter={(value) => value === 'domestic' ? 'Domestic' : value === 'international' ? 'International' : 'Prior Year'}
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
        />

        <Area
          type="monotone"
          dataKey="domestic"
          stackId="spend"
          stroke={CHART_COLORS.primary}
          fill="url(#gradDom)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: CHART_COLORS.primary }}
        />
        <Area
          type="monotone"
          dataKey="international"
          stackId="spend"
          stroke={CHART_COLORS.secondary}
          fill="url(#gradInt)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: CHART_COLORS.secondary }}
        />
        <Line
          type="monotone"
          dataKey="priorYear"
          stroke={CHART_COLORS.priorYear}
          strokeWidth={1.5}
          strokeDasharray="5 4"
          dot={false}
          activeDot={{ r: 3, fill: CHART_COLORS.priorYear }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
