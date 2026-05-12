"use client"

import { useRouter } from 'next/navigation'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { ProgrammeHealthCard } from '@/types/analytics'

interface HealthCardItemProps {
  card: ProgrammeHealthCard
}

const STATUS_DOT: Record<string, string> = {
  green:   'bg-parrot',
  amber:   'bg-warning',
  red:     'bg-danger',
  neutral: 'bg-sage-mid',
}

const STATUS_RING: Record<string, string> = {
  green:   'ring-parrot/30',
  amber:   'ring-warning/30',
  red:     'ring-danger/30',
  neutral: 'ring-sage-border',
}

export function HealthCardItem({ card }: HealthCardItemProps) {
  const router = useRouter()

  const hasDelta  = card.delta !== null && card.delta !== undefined
  // For inverse metrics, positive delta is bad; for normal metrics, negative delta is bad
  const isGood    = hasDelta
    ? (card.deltaInverse ? (card.delta! < 0) : (card.delta! > 0))
    : true
  const isNeutral = card.status === 'neutral'

  function handleClick() {
    if (card.drilldown) router.push(card.drilldown)
  }

  return (
    <div
      onClick={handleClick}
      role={card.drilldown ? 'button' : undefined}
      className={cn(
        "bg-white rounded-2xl border border-sage-border shadow-card p-5 flex flex-col gap-3",
        card.drilldown && "cursor-pointer hover:shadow-card-hover transition-shadow"
      )}
    >
      {/* Header row: label + status dot */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-sage-mid uppercase tracking-wide truncate">
          {card.label}
        </p>
        <span className={cn(
          "shrink-0 w-2.5 h-2.5 rounded-full ring-2",
          STATUS_DOT[card.status],
          STATUS_RING[card.status],
        )} />
      </div>

      {/* Value + delta badge */}
      <div className="flex items-end justify-between gap-2">
        <span className="text-2xl font-bold font-display text-forest leading-none">
          {card.formatted}
        </span>

        {hasDelta && !isNeutral && (
          <span className={cn(
            "shrink-0 flex items-center gap-0.5 text-xs font-semibold rounded-full px-2.5 py-1",
            isGood ? "bg-parrot text-forest" : "bg-danger-subtle text-danger-text"
          )}>
            {isGood ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {card.delta! > 0 ? '+' : ''}{card.delta}%
          </span>
        )}
      </div>

      {/* Sublabel */}
      <p className="text-xs text-sage-muted leading-snug">{card.sublabel}</p>

      {/* Delta label */}
      {hasDelta && card.deltaLabel && (
        <p className="text-xs text-sage-muted">{card.deltaLabel}</p>
      )}
    </div>
  )
}
