"use client"
// components/charts/DonutChart.tsx — Generic ring chart with center label + compact legend

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"

export interface DonutSlice {
  name:  string
  value: number
}

interface DonutChartProps {
  data:            DonutSlice[]
  label:           string            // metric name in ring center
  valueFormatter?: (v: number) => string
  colors?:         string[]
  ringHeight?:     number
  innerRadius?:    number
  outerRadius?:    number
}

const DEFAULT_COLORS = [
  CHART_COLORS.primary,
  CHART_COLORS.tertiary,
  CHART_COLORS.secondary,
  CHART_COLORS.priorYear,
]

export function DonutChart({
  data,
  label,
  valueFormatter = (v) => `${v}`,
  colors = DEFAULT_COLORS,
  ringHeight = 160,
  innerRadius = 48,
  outerRadius = 72,
}: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Ring + center overlay */}
      <div className="relative w-full" style={{ height: ringHeight }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={colors[i % colors.length]} fillOpacity={0.9} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v, name) => [valueFormatter(v as number), name]}
              contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
              labelStyle={{ display: 'none' }}
              itemStyle={{ color: CHART_COLORS.tooltipText }}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Absolute center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-0.5">
          <span className="text-base font-bold font-mono text-forest leading-none">
            {valueFormatter(total)}
          </span>
          <span className="text-[10px] text-sage-muted leading-none">{label}</span>
        </div>
      </div>

      {/* Compact legend */}
      <div className="w-full space-y-1.5 px-1">
        {data.map((d, i) => {
          const pct = total > 0 ? Math.round((d.value / total) * 100) : 0
          return (
            <div key={d.name} className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: colors[i % colors.length] }} />
                <span className="text-[11px] text-sage-mid truncate">{d.name}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-mono text-forest font-semibold">{valueFormatter(d.value)}</span>
                <span className="text-[10px] text-sage-muted w-7 text-right">{pct}%</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
