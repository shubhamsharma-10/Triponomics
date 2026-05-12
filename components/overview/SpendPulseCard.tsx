"use client"

import { useRouter } from 'next/navigation'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { CHART_COLORS } from '@/lib/utils/constants'
import type { SpendPulseItem } from '@/types/analytics'

interface SpendPulseCardProps {
  item: SpendPulseItem
}

function formatCurrent(item: SpendPulseItem): string {
  if (item.unit === 'INR') return `₹${(item.current / 100000).toFixed(2)}L`
  if (item.unit === 'percent') return `${item.current}%`
  return item.current.toLocaleString('en-IN')
}

const LINE_COLOR: Record<string, string> = {
  green:   CHART_COLORS.secondary,
  amber:   CHART_COLORS.warning,
  red:     CHART_COLORS.danger,
  neutral: CHART_COLORS.tertiary,
}

export function SpendPulseCard({ item }: SpendPulseCardProps) {
  const router    = useRouter()
  const isUp      = item.delta > 0
  const isGood    = item.status === 'green' || item.status === 'neutral'
  const lineColor = LINE_COLOR[item.status] ?? CHART_COLORS.tertiary

  // Shape recharts expects
  const chartData = item.points.map((v, i) => ({ i, v }))

  return (
    <button
      onClick={() => router.push(item.drilldown)}
      className="bg-white rounded-2xl border border-sage-border shadow-card p-5 flex flex-col gap-3 text-left hover:shadow-card-hover transition-shadow w-full"
    >
      {/* Label */}
      <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">{item.label}</p>

      {/* Value + trend */}
      <div className="flex items-end justify-between gap-2">
        <span className="text-2xl font-bold font-display text-forest leading-none">
          {formatCurrent(item)}
        </span>
        <span className={cn(
          "shrink-0 flex items-center gap-0.5 text-xs font-semibold rounded-full px-2.5 py-1",
          item.status === 'red'    ? "bg-danger-subtle text-danger-text" :
          item.status === 'amber'  ? "bg-warning-subtle text-warning-text" :
          isGood ? "bg-parrot text-forest" : "bg-sage text-sage-mid"
        )}>
          {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {isUp ? '+' : ''}{item.delta}%
        </span>
      </div>

      {/* Sparkline — no axes, pattern only */}
      <div className="h-12 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="v"
              stroke={lineColor}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </button>
  )
}
