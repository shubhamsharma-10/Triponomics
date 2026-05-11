"use client"
// components/charts/LollipopChart.tsx — Horizontal lollipop: stem + circle head per item
// Used for ARR comparison — clearly shows ranking with visual weight on the value

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, LabelList,
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"

export interface LollipopItem {
  name:  string
  value: number
}

interface LollipopChartProps {
  data:            LollipopItem[]
  valueFormatter?: (v: number) => string
  colors?:         string[]     // one per bar; if shorter than data, cycles
  barColor?:       string       // single color for all bars (ignored when colors provided)
  height?:         number
  yWidth?:         number
}

// Custom Recharts bar shape: draws a 2px stem + 8px filled circle at the end
function LollipopShape(props: {
  x?: number; y?: number; width?: number; height?: number; fill?: string
}) {
  const { x = 0, y = 0, width = 0, height = 0, fill = CHART_COLORS.primary } = props
  if (width <= 0) return null
  const cy    = y + height / 2
  const headR = 8
  return (
    <g>
      {/* Stem */}
      <line x1={x} y1={cy} x2={x + width} y2={cy} stroke={fill} strokeWidth={2} strokeOpacity={0.55} />
      {/* Head */}
      <circle cx={x + width} cy={cy} r={headR} fill={fill} fillOpacity={0.9} />
    </g>
  )
}

export function LollipopChart({
  data,
  valueFormatter = (v) => `${v}`,
  colors,
  barColor = CHART_COLORS.primary,
  height = 200,
  yWidth = 100,
}: LollipopChartProps) {
  const maxVal = Math.max(...data.map(d => d.value))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 56, left: 8, bottom: 4 }}
        barCategoryGap="32%"
      >
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" horizontal={false} />
        <XAxis
          type="number"
          domain={[0, maxVal * 1.12]}
          hide
        />
        <YAxis
          type="category"
          dataKey="name"
          width={yWidth}
          tick={{ fontSize: 12, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          formatter={(v) => [valueFormatter(v as number), 'Value']}
          contentStyle={{ background: CHART_COLORS.tooltip, border: 'none', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
          cursor={false}
        />
        <Bar dataKey="value" shape={<LollipopShape />} maxBarSize={24}>
          {data.map((_, i) => (
            <Cell
              key={i}
              fill={colors ? colors[i % colors.length] : barColor}
            />
          ))}
          <LabelList
            dataKey="value"
            position="right"
            formatter={(v: unknown) => valueFormatter(v as number)}
            style={{ fontSize: 11, fill: CHART_COLORS.tertiary, fontFamily: 'monospace' }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
