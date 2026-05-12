"use client"

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
  ReferenceLine,
} from "recharts"
import { CHART_COLORS } from "@/lib/utils/constants"
import type { RiskBubble } from "@/types/compliance"

// Default quadrant threshold lines (overridable via props)
const DEFAULT_X_THRESHOLD = 75   // % violation rate
const DEFAULT_Y_THRESHOLD = 15   // ₹L spend at risk

const BUBBLE_COLORS: Record<RiskBubble['quadrant'], string> = {
  'critical':           CHART_COLORS.danger,
  'monitor-cost':       CHART_COLORS.warning,
  'improve-behaviour':  CHART_COLORS.tertiary,
  'compliant':          CHART_COLORS.secondary,
}

function abbrevBU(bu: string): string {
  const words = bu.split(' ')
  if (words[1] === 'INTL')         return 'INTL'
  if (words[1] === 'MARKETING')    return 'MKT'
  if (words[1] === 'TRANSFORMATION') return 'TRANS'
  if (words[1] === 'PAYMENT')      return 'PAY'
  if (words[1] === 'SERVICES')     return 'SVC'
  return (words[1] ?? words[0]).substring(0, 5).toUpperCase()
}

function bubbleRadius(tripVolume: number): number {
  return Math.max(12, Math.min(34, Math.sqrt(tripVolume) * 0.72))
}

// Used as label prop on ReferenceArea — Recharts clones and injects viewBox
function QuadrantLabel(props: {
  text:    string
  fill:    string
  align:   'tr' | 'tl' | 'br' | 'bl'
  viewBox?: { x: number; y: number; width: number; height: number }
  [k: string]: unknown
}) {
  const { viewBox: vb, text, fill, align } = props
  if (!vb) return null
  const x = align.endsWith('r') ? vb.x + vb.width - 8 : vb.x + 8
  const y = align.startsWith('t') ? vb.y + 16 : vb.y + vb.height - 8
  return (
    <text x={x} y={y} textAnchor={align.endsWith('r') ? 'end' : 'start'}
      fontSize={9} fontWeight={700} fill={fill as string} fillOpacity={0.75}>
      {text}
    </text>
  )
}

function CustomBubble(props: Record<string, unknown>) {
  const cx      = (props.cx as number)      ?? 0
  const cy      = (props.cy as number)      ?? 0
  const payload = props.payload as RiskBubble | undefined
  if (!payload) return null
  const fill = BUBBLE_COLORS[payload.quadrant] ?? CHART_COLORS.tertiary
  const r    = bubbleRadius(payload.tripVolume)
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} fillOpacity={0.88} stroke="#fff" strokeWidth={2} />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle"
        fontSize={8} fontWeight={700} fill="#fff" style={{ pointerEvents: 'none' }}>
        {abbrevBU(payload.bu)}
      </text>
    </g>
  )
}

function CustomTooltip({ active, payload }: {
  active?:  boolean
  payload?: Array<{ payload?: RiskBubble }>
}) {
  if (!active || !payload?.length) return null
  const d = payload[0]?.payload
  if (!d) return null
  return (
    <div className="bg-forest text-white text-xs rounded-xl px-3 py-2.5 shadow-lg space-y-1 min-w-48">
      <p className="font-semibold text-sm mb-1">{d.bu}</p>
      <p className="flex justify-between gap-4">
        <span style={{ color: CHART_COLORS.secondary }}>Violation Rate</span>
        <span className="font-mono font-semibold">{d.violationPct}%</span>
      </p>
      <p className="flex justify-between gap-4">
        <span style={{ color: CHART_COLORS.secondary }}>Spend at Risk</span>
        <span className="font-mono font-semibold">₹{d.spendAtRisk.toFixed(2)}L</span>
      </p>
      <p className="flex justify-between gap-4">
        <span style={{ color: CHART_COLORS.secondary }}>Trip Volume</span>
        <span className="font-mono font-semibold">{d.tripVolume.toLocaleString('en-IN')}</span>
      </p>
      <p className="flex justify-between gap-4">
        <span style={{ color: CHART_COLORS.secondary }}>Top Violation</span>
        <span className="font-semibold">{d.topViolation}</span>
      </p>
    </div>
  )
}

interface RiskBubbleChartProps {
  data:        RiskBubble[]
  xThreshold?: number   // default 75 — % violation rate divider
  yThreshold?: number   // default 15 — ₹L spend-at-risk divider
}

export function RiskBubbleChart({ data, xThreshold, yThreshold }: RiskBubbleChartProps) {
  const X_THRESHOLD = xThreshold ?? DEFAULT_X_THRESHOLD
  const Y_THRESHOLD = yThreshold ?? DEFAULT_Y_THRESHOLD
  const maxY = Math.ceil(Math.max(...data.map(d => d.spendAtRisk)) * 1.25)

  return (
    <ResponsiveContainer width="100%" height={320}>
      <ScatterChart margin={{ top: 20, right: 48, bottom: 36, left: 16 }}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" />

        {/* Quadrant shading */}
        <ReferenceArea x1={X_THRESHOLD} x2={100}          y1={Y_THRESHOLD} y2={maxY}
          fill={CHART_COLORS.danger}    fillOpacity={0.05}
          label={<QuadrantLabel text="CRITICAL — Act Now"  fill={CHART_COLORS.danger}   align="tr" />}
        />
        <ReferenceArea x1={0}          x2={X_THRESHOLD}   y1={Y_THRESHOLD} y2={maxY}
          fill={CHART_COLORS.warning}   fillOpacity={0.05}
          label={<QuadrantLabel text="Monitor Cost"        fill={CHART_COLORS.warning}  align="tl" />}
        />
        <ReferenceArea x1={X_THRESHOLD} x2={100}          y1={0}           y2={Y_THRESHOLD}
          fill={CHART_COLORS.tertiary}  fillOpacity={0.06}
          label={<QuadrantLabel text="Improve Behaviour"   fill={CHART_COLORS.tertiary} align="br" />}
        />
        <ReferenceArea x1={0}          x2={X_THRESHOLD}   y1={0}           y2={Y_THRESHOLD}
          fill={CHART_COLORS.secondary} fillOpacity={0.06}
          label={<QuadrantLabel text="Compliant"           fill={CHART_COLORS.tertiary} align="bl" />}
        />

        {/* Threshold dividers */}
        <ReferenceLine x={X_THRESHOLD} stroke={CHART_COLORS.grid} strokeDasharray="6 3" strokeWidth={1.5} />
        <ReferenceLine y={Y_THRESHOLD} stroke={CHART_COLORS.grid} strokeDasharray="6 3" strokeWidth={1.5} />

        <XAxis
          type="number"
          dataKey="violationPct"
          domain={[0, 100]}
          name="Violation %"
          tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v}%`}
          label={{
            value: 'Violation Frequency (%)',
            position: 'insideBottom',
            offset: -22,
            style: { fontSize: 10, fill: CHART_COLORS.tertiary },
          }}
        />
        <YAxis
          type="number"
          dataKey="spendAtRisk"
          name="Spend at Risk"
          domain={[0, maxY]}
          tick={{ fontSize: 10, fill: CHART_COLORS.tertiary }}
          tickLine={false}
          axisLine={false}
          width={52}
          tickFormatter={(v) => `₹${v}L`}
          label={{
            value: 'Spend at Risk (₹L)',
            angle: -90,
            position: 'insideLeft',
            offset: 14,
            style: { fontSize: 10, fill: CHART_COLORS.tertiary },
          }}
        />
        <ZAxis type="number" dataKey="tripVolume" range={[200, 2400]} />

        <Tooltip content={<CustomTooltip />} />

        <Scatter
          data={data}
          shape={(props) => <CustomBubble {...(props as unknown as Record<string, unknown>)} />}
        />
      </ScatterChart>
    </ResponsiveContainer>
  )
}
