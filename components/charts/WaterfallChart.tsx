"use client"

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
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"

interface WaterfallItem {
  name:  string
  value: number      // positive = add, negative = deduct
  type:  'start' | 'add' | 'deduct' | 'total'
  label: string      // formatted display label
}

interface WaterfallChartProps {
  data:   WaterfallItem[]
  height?: number
}

// Build recharts-compatible stacked bars from waterfall items
function buildChartData(items: WaterfallItem[]) {
  let running = 0
  return items.map((item) => {
    const base  = item.type === 'start' || item.type === 'total' ? 0 : running
    const delta = Math.abs(item.value)
    const isNeg = item.value < 0

    if (item.type !== 'total') running += item.value

    return {
      name:      item.name,
      base,
      positive:  isNeg || item.type === 'start' || item.type === 'total' ? delta : 0,
      negative:  isNeg ? delta : 0,
      isTotal:   item.type === 'total',
      isStart:   item.type === 'start',
      isDeduct:  isNeg,
      label:     item.label,
      running,
    }
  })
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ payload: ReturnType<typeof buildChartData>[0] }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2 shadow-lg space-y-1">
      <p className="font-semibold mb-1">{label}</p>
      <p className="font-mono">{d.label}</p>
    </div>
  )
}

export function WaterfallChart({ data, height = 280 }: WaterfallChartProps) {
  const chart = buildChartData(data)

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chart} margin={{ top: 8, right: 12, left: 0, bottom: 0 }} barCategoryGap="35%">
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(v) => `₹${v}L`}
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          width={52}
        />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine y={0} stroke={CHART_COLORS.grid} />

        {/* Invisible base — lifts the visible bar */}
        <Bar dataKey="base" fill="transparent" stackId="wf" />

        {/* Visible bar — color based on type */}
        <Bar dataKey="positive" stackId="wf" radius={[4, 4, 0, 0]} maxBarSize={48}>
          {chart.map((entry, idx) => (
            <Cell
              key={idx}
              fill={
                entry.isTotal  ? CHART_COLORS.primary
                : entry.isStart ? CHART_COLORS.tertiary
                : entry.isDeduct ? CHART_COLORS.secondary   // refund = positive (parrot)
                : CHART_COLORS.danger
              }
              fillOpacity={0.9}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export type { WaterfallItem }
