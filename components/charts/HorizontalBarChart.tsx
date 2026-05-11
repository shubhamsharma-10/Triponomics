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
  LabelList,
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"

// ─── Generic Horizontal Bar (single metric) ───────────────────────────────────

interface SingleBarItem {
  name:  string
  value: number
  pct?:  number
}

interface HorizontalBarChartProps {
  data:           SingleBarItem[]
  dataKey?:       string
  valueFormatter?: (v: number) => string
  height?:        number
  barColor?:      string
}

export function HorizontalBarChart({
  data,
  dataKey = 'value',
  valueFormatter = (v) => `${v}`,
  height = 260,
  barColor = CHART_COLORS.primary,
}: HorizontalBarChartProps) {
  const maxVal = Math.max(...data.map(d => d.value))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 0, right: 64, left: 8, bottom: 0 }}
        barCategoryGap="28%"
      >
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" horizontal={false} />
        <XAxis
          type="number"
          domain={[0, maxVal * 1.1]}
          hide
        />
        <YAxis
          type="category"
          dataKey="name"
          width={140}
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          formatter={(v) => [valueFormatter(v as number), 'Spend']}
          contentStyle={{
            background: CHART_COLORS.tooltip,
            border: 'none',
            borderRadius: 10,
            fontSize: 12,
          }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600, marginBottom: 2 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
        />
        <Bar dataKey={dataKey} radius={[0, 6, 6, 0]} maxBarSize={20}>
          {data.map((entry, idx) => (
            <Cell key={idx} fill={barColor} fillOpacity={0.85 - idx * 0.05} />
          ))}
          <LabelList
            dataKey="pct"
            position="right"
            style={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
            formatter={(v) => (v !== null && v !== undefined && v !== '') ? `${v}%` : ''}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

// ─── Dual-metric Horizontal Bar (tickets + spend side labels) ─────────────────

interface DualBarItem {
  name:       string
  primary:    number
  secondary:  number
  primaryLabel?:   string
  secondaryLabel?: string
}

interface DualHorizontalBarChartProps {
  data:            DualBarItem[]
  primaryKey?:     string
  secondaryKey?:   string
  primaryColor?:   string
  secondaryColor?: string
  primaryFormatter?:   (v: number) => string
  secondaryFormatter?: (v: number) => string
  height?:         number
}

export function DualHorizontalBarChart({
  data,
  primaryKey    = 'primary',
  secondaryKey  = 'secondary',
  primaryColor  = CHART_COLORS.primary,
  secondaryColor = CHART_COLORS.tertiary,
  primaryFormatter   = (v) => `${v}`,
  secondaryFormatter = (v) => `${v}`,
  height = 200,
}: DualHorizontalBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 0, right: 8, left: 8, bottom: 0 }}
        barCategoryGap="30%"
        barGap={4}
      >
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" horizontal={false} />
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="name"
          width={120}
          tick={{ fontSize: 11, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            background: CHART_COLORS.tooltip,
            border: 'none',
            borderRadius: 10,
            fontSize: 12,
          }}
          labelStyle={{ color: CHART_COLORS.tooltipText, fontWeight: 600, marginBottom: 2 }}
          itemStyle={{ color: CHART_COLORS.tooltipText }}
          formatter={(v, name) =>
            name === primaryKey
              ? [primaryFormatter(v as number), 'Tickets']
              : [secondaryFormatter(v as number), 'Spend']
          }
        />
        <Bar dataKey={primaryKey}   fill={primaryColor}   radius={[0, 4, 4, 0]} maxBarSize={14} />
        <Bar dataKey={secondaryKey} fill={secondaryColor} radius={[0, 4, 4, 0]} maxBarSize={14} />
      </BarChart>
    </ResponsiveContainer>
  )
}
