"use client"

import { useRouter } from 'next/navigation'
import { RiskBubbleChart } from '@/components/charts/RiskBubbleChart'
import type { BuRiskBubble } from '@/types/analytics'
import type { RiskBubble } from '@/types/compliance'

// Tighter thresholds for the overview context (5 BUs, smaller spend range)
const X_THRESHOLD = 60   // % violation rate
const Y_THRESHOLD = 6    // ₹L spend at risk

function toRiskBubble(b: BuRiskBubble): RiskBubble {
  const violationPct = Math.round(100 - b.compliancePct)
  const spendAtRisk  = +(b.spendINR / 100000).toFixed(2)
  const highV = violationPct >= X_THRESHOLD
  const highS = spendAtRisk  >= Y_THRESHOLD
  const quadrant: RiskBubble['quadrant'] =
    highV && highS  ? 'critical' :
    !highV && highS ? 'monitor-cost' :
    highV && !highS ? 'improve-behaviour' : 'compliant'
  return { bu: b.bu, violationPct, spendAtRisk, tripVolume: b.tripCount, topViolation: b.topViolation, quadrant }
}

interface OrgRiskMapProps {
  bubbles: BuRiskBubble[]
}

export function OrgRiskMap({ bubbles }: OrgRiskMapProps) {
  const router   = useRouter()
  const chartData = bubbles.map(toRiskBubble)

  return (
    <div className="bg-white rounded-2xl border border-sage-border shadow-card p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-forest">Organisation Risk Map</h3>
          <p className="text-xs text-sage-muted mt-0.5">
            Bubble size = trip volume · Click a quadrant label to investigate
          </p>
        </div>
        <div className="flex gap-3 text-xs text-sage-muted">
          {bubbles.map(b => (
            <button
              key={b.bu}
              onClick={() => router.push(b.drilldown)}
              className="hover:text-forest transition-colors truncate max-w-[80px]"
              title={b.bu}
            >
              {b.bu.split(' ')[1] ?? b.bu}
            </button>
          ))}
        </div>
      </div>
      <RiskBubbleChart
        data={chartData}
        xThreshold={X_THRESHOLD}
        yThreshold={Y_THRESHOLD}
      />
    </div>
  )
}
