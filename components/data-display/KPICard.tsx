"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import type { KPICardData } from "@/types/analytics"

interface KPICardProps {
  kpi: KPICardData
}

export function KPICard({ kpi }: KPICardProps) {
  const hasDelta   = kpi.delta !== undefined && kpi.delta !== null
  const isShare    = hasDelta && kpi.deltaType === 'share'
  const isPositive = hasDelta && (kpi.delta ?? 0) >= 0

  return (
    <div className="bg-white rounded-2xl border border-sage-border shadow-card p-5 flex flex-col gap-3">
      <p className="text-xs font-medium text-sage-mid uppercase tracking-wide truncate">
        {kpi.label}
      </p>

      <div className="flex items-end justify-between gap-2">
        <span className="text-2xl font-bold font-display text-forest leading-none">
          {kpi.value}
        </span>

        {hasDelta && (
          isShare ? (
            <span className="shrink-0 text-xs font-medium bg-sage text-sage-mid rounded-full px-2.5 py-1">
              {kpi.delta}% {kpi.deltaLabel}
            </span>
          ) : (
            <span className={cn(
              "shrink-0 flex items-center gap-0.5 text-xs font-semibold rounded-full px-2.5 py-1",
              isPositive
                ? "bg-parrot text-forest"
                : "bg-danger-subtle text-danger-text"
            )}>
              {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {isPositive ? '+' : ''}{kpi.delta}%
            </span>
          )
        )}
      </div>

      {kpi.sublabel && (
        <p className="text-xs text-sage-muted leading-snug">{kpi.sublabel}</p>
      )}

      {hasDelta && !isShare && kpi.deltaLabel && (
        <p className="text-xs text-sage-muted">{kpi.deltaLabel}</p>
      )}
    </div>
  )
}
