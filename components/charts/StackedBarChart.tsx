'use client'
// components/charts/StackedBarChart.tsx
// Vertical stacked bar chart — used by Airline & Supplier §F (FSC/LCC by Route)
// Reusable: any two-series stacked bar with string X-axis

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { CHART_COLORS } from '@/lib/utils/constants'

interface StackedBarItem {
  [key: string]: string | number   // index signature required for Recharts data prop
}

interface StackedBarChartProps {
  data:           StackedBarItem[]
  xKey:           string
  primaryKey:     string
  secondaryKey:   string
  primaryLabel:   string
  secondaryLabel: string
  valueFormatter?: (v: number) => string
  height?:        number
}

function CustomTooltip({ active, payload, label, primaryLabel, secondaryLabel, valueFormatter }: {
  active?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload?: readonly any[]
  label?: string | number
  primaryLabel: string
  secondaryLabel: string
  valueFormatter: (v: number) => string
}) {
  if (!active || !payload?.length) return null
  const total = payload.reduce((s, p) => s + (p.value as number), 0)
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1 min-w-[160px]">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="flex justify-between gap-4">
          <span style={{ color: p.color }}>{p.name === 'fsc' ? primaryLabel : secondaryLabel}</span>
          <span className="font-mono">{valueFormatter(p.value as number)}</span>
        </p>
      ))}
      <p className="flex justify-between gap-4 border-t border-white/20 pt-1 mt-1">
        <span className="text-white/70">Total</span>
        <span className="font-mono font-semibold">{valueFormatter(total)}</span>
      </p>
    </div>
  )
}

export function StackedBarChart({
  data,
  xKey,
  primaryKey,
  secondaryKey,
  primaryLabel,
  secondaryLabel,
  valueFormatter = (v) => `${v}`,
  height = 260,
}: StackedBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barCategoryGap="28%">
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey={xKey}
          tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tickFormatter={valueFormatter}
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          width={40}
        />
        <Tooltip
          content={(props) => (
            <CustomTooltip
              {...props}
              primaryLabel={primaryLabel}
              secondaryLabel={secondaryLabel}
              valueFormatter={valueFormatter}
            />
          )}
        />
        <Legend
          formatter={(v) => v === primaryKey ? primaryLabel : secondaryLabel}
          wrapperStyle={{ fontSize: 11 }}
        />
        <Bar dataKey={primaryKey}   fill={CHART_COLORS.primary}   stackId="a" radius={[0, 0, 0, 0]} />
        <Bar dataKey={secondaryKey} fill={CHART_COLORS.secondary}  stackId="a" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
