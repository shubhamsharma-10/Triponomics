"use client"

import { PageHeader }            from '@/components/layout/PageHeader'
import { HealthCardItem }        from '@/components/overview/HealthCardItem'
import { AnomalyFeed }           from '@/components/overview/AnomalyFeed'
import { SavingsCommandPanel }   from '@/components/overview/SavingsCommandPanel'
import { OrgRiskMap }            from '@/components/overview/OrgRiskMap'
import { CrossModuleInsights }   from '@/components/overview/CrossModuleInsights'
import { SpendPulseCard }        from '@/components/overview/SpendPulseCard'
import { useOverviewData }       from '@/hooks/useOverviewData'

export default function OverviewPage() {
  const {
    healthCards,
    anomalyAlerts,
    savingsWaterfall,
    savingsLevers,
    riskBubbles,
    insights,
    spendPulse,
  } = useOverviewData()

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* ── Page header ── */}
      <PageHeader
        title="Executive Overview"
        breadcrumb={['Dashboard', 'Executive Overview']}
      />

      {/* ── Section A — Programme Health Scorecard (6 cards) ── */}
      <section>
        
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {healthCards.map(card => (
            <HealthCardItem key={card.id} card={card} />
          ))}
        </div>
      </section>

      {/* ── Section B — Savings + Anomaly Feed (70/30 split) ── */}
      <section className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-4" style={{ minHeight: 480 }}>
        <SavingsCommandPanel summary={savingsWaterfall} levers={savingsLevers} />
        <AnomalyFeed alerts={anomalyAlerts} />
      </section>

      {/* ── Section C — Organisation Risk Map ── */}
      <section>
        <OrgRiskMap bubbles={riskBubbles} />
      </section>

      {/* ── Section D — Cross-Module Intelligence ── */}
      <section>
        <CrossModuleInsights insights={insights} />
      </section>

      {/* ── Section E — Spend Pulse (4 sparkline cards) ── */}
      <section>
        <h2 className="text-sm font-semibold text-forest uppercase tracking-widest mb-3">
          Spend Pulse
        </h2>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {spendPulse.map(item => (
            <SpendPulseCard key={item.id} item={item} />
          ))}
        </div>
      </section>

    </div>
  )
}
