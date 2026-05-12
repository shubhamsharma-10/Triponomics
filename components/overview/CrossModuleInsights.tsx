"use client"

import { useRouter } from 'next/navigation'
import { AlertTriangle, TrendingDown, Plane, TrendingUp, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { CrossModuleInsight, InsightType } from '@/types/analytics'

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  AlertTriangle,
  TrendingDown,
  Plane,
  TrendingUp,
  Sparkles,
}

const TYPE_STYLES: Record<InsightType, { border: string; iconBg: string }> = {
  risk:    { border: 'border-l-danger',   iconBg: 'bg-danger-subtle' },
  anomaly: { border: 'border-l-warning',  iconBg: 'bg-warning-subtle' },
  trend:   { border: 'border-l-forest',   iconBg: 'bg-sage' },
  savings: { border: 'border-l-parrot',   iconBg: 'bg-parrot/20' },
}

interface CrossModuleInsightsProps {
  insights: CrossModuleInsight[]
}

export function CrossModuleInsights({ insights }: CrossModuleInsightsProps) {
  const router = useRouter()

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-forest">Cross-Module Intelligence</h3>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {insights.map(insight => {
          const Icon   = ICON_MAP[insight.icon] ?? AlertTriangle
          const styles = TYPE_STYLES[insight.type]
          return (
            <div
              key={insight.id}
              className={cn(
                "bg-white rounded-2xl border border-sage-border shadow-card p-5",
                "border-l-4",
                styles.border
              )}
            >
              {/* Icon + title + sources */}
              <div className="flex items-start gap-3 mb-3">
                <span className={cn("shrink-0 w-8 h-8 rounded-lg flex items-center justify-center", styles.iconBg)}>
                  <Icon size={15} className="text-forest" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-forest leading-snug">{insight.title}</p>
                  <div className="flex gap-1 mt-1 flex-wrap">
                    {insight.sources.map(s => (
                      <span key={s} className="text-xs bg-sage text-sage-mid rounded-full px-2 py-0.5">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Body */}
              <p className="text-xs text-sage-mid leading-relaxed mb-3">{insight.body}</p>

              {/* Action buttons */}
              <div className="flex gap-2 flex-wrap">
                {insight.actions.map(action => (
                  <button
                    key={action.label}
                    onClick={() => router.push(action.drilldown)}
                    className="text-xs font-medium text-forest bg-sage hover:bg-sage-border rounded-lg px-3 py-1.5 transition-colors"
                  >
                    {action.label} →
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
