"use client"

import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import type { AnomalyAlert } from '@/types/analytics'

interface AnomalyFeedProps {
  alerts: AnomalyAlert[]
}

const SEVERITY_STYLES = {
  red:   { dot: 'bg-danger',   badge: 'bg-danger-subtle text-danger-text',     label: 'Critical' },
  amber: { dot: 'bg-warning',  badge: 'bg-warning-subtle text-warning-text',   label: 'Warning' },
  blue:  { dot: 'bg-info',     badge: 'bg-info-subtle text-info-text',         label: 'Info' },
}

const MODULE_COLORS: Record<AnomalyAlert['module'], string> = {
  Air:        'text-sage-mid',
  Hotel:      'text-sage-mid',
  Finance:    'text-sage-mid',
  Compliance: 'text-sage-mid',
  System:     'text-sage-mid',
}

export function AnomalyFeed({ alerts }: AnomalyFeedProps) {
  const router = useRouter()

  return (
    <div className="bg-white rounded-2xl border border-sage-border shadow-card flex flex-col h-full">
      <div className="px-5 py-4 border-b border-sage-border flex items-center justify-between">
        <h3 className="text-sm font-semibold text-forest">Live Anomaly Feed</h3>
        <span className="text-xs text-sage-muted">{alerts.length} alerts</span>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-sage-border">
        {alerts.map(alert => {
          const s = SEVERITY_STYLES[alert.severity] ?? SEVERITY_STYLES.blue
          return (
            <button
              key={alert.id}
              onClick={() => router.push(alert.drilldown)}
              className="w-full text-left px-5 py-3.5 hover:bg-sage transition-colors flex gap-3 items-start"
            >
              {/* Severity dot */}
              <span className={cn('mt-1.5 shrink-0 w-2 h-2 rounded-full', s.dot)} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <span className={cn('text-xs font-semibold rounded-full px-2 py-0.5', s.badge)}>
                    {s.label}
                  </span>
                  <span className={cn('text-xs', MODULE_COLORS[alert.module])}>
                    {alert.module}
                  </span>
                </div>
                <p className="text-xs font-medium text-forest leading-snug truncate">
                  {alert.title}
                </p>
                <p className="text-xs text-sage-muted mt-0.5 leading-snug">
                  {alert.detail}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
