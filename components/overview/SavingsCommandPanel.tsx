"use client"

import { useRouter } from 'next/navigation'
import { Zap, Plane, Star, ChevronRight } from 'lucide-react'
import { WaterfallChart } from '@/components/charts/WaterfallChart'
import type { SavingsLever, SavingsWaterfallSummary } from '@/types/analytics'
import type { WaterfallItem } from '@/types/finance'

const LEVER_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Zap,
  Plane,
  Star,
}

function toWaterfallItems(
  summary: SavingsWaterfallSummary,
  levers: SavingsLever[],
): WaterfallItem[] {
  const toL = (v: number) => +(v / 100000).toFixed(2)
  return [
    { name: 'Current Spend', value: toL(summary.currentSpend), type: 'start', label: `₹${toL(summary.currentSpend)}L` },
    ...levers.map(l => ({
      name:  l.label,
      value: -toL(l.savingsINR),
      type:  'deduct' as const,
      label: `-₹${toL(l.savingsINR)}L`,
    })),
    { name: 'Optimised', value: toL(summary.optimisedSpend), type: 'total', label: `₹${toL(summary.optimisedSpend)}L` },
  ]
}

interface SavingsCommandPanelProps {
  summary: SavingsWaterfallSummary
  levers:  SavingsLever[]
}

export function SavingsCommandPanel({ summary, levers }: SavingsCommandPanelProps) {
  const router  = useRouter()
  const items   = toWaterfallItems(summary, levers)
  const totalL  = (summary.totalSavings / 100000).toFixed(2)

  return (
    <div className="bg-white rounded-2xl border border-sage-border shadow-card flex flex-col gap-0 h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-sage-border flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-forest">Savings Command Panel</h3>
          <p className="text-xs text-sage-muted mt-0.5">₹{totalL}L recoverable this period</p>
        </div>
      </div>

      {/* Waterfall chart */}
      <div className="px-2 pt-2">
        <WaterfallChart data={items} height={200} />
      </div>

      {/* Lever cards */}
      <div className="px-5 pb-5 flex flex-col gap-2">
        {levers.map(lever => {
          const Icon    = LEVER_ICONS[lever.icon] ?? Zap
          const savingsL = (lever.savingsINR / 100000).toFixed(1)
          return (
            <button
              key={lever.id}
              onClick={() => router.push(lever.drilldown)}
              className="flex items-center gap-3 p-3 rounded-xl bg-sage hover:bg-sage-border transition-colors text-left group"
            >
              <span className="shrink-0 w-8 h-8 rounded-lg bg-parrot/20 flex items-center justify-center">
                <Icon size={15} className="text-forest" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-forest">{lever.label}</p>
                <p className="text-xs text-sage-muted truncate">{lever.description}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xs font-bold text-forest font-mono">₹{savingsL}L</p>
                <p className="text-xs text-sage-muted">{lever.tripsAffected.toLocaleString('en-IN')} trips</p>
              </div>
              <ChevronRight size={14} className="shrink-0 text-sage-mid opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          )
        })}
      </div>
    </div>
  )
}
