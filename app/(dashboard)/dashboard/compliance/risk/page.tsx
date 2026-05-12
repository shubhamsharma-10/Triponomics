"use client"

import { PageHeader }          from "@/components/layout/PageHeader"
import { ChartWrapper }        from "@/components/charts/ChartWrapper"
import { HorizontalBarChart }  from "@/components/charts/HorizontalBarChart"
import { RiskBubbleChart }     from "@/components/charts/RiskBubbleChart"
import { useComplianceRisk }   from "@/hooks/useComplianceData"
import { CHART_COLORS }        from "@/lib/utils/constants"

const SEVERITY_STYLES = {
  critical: { dot: 'bg-danger',   badge: 'bg-danger-subtle text-danger-text',   label: 'Critical' },
  high:     { dot: 'bg-warning',  badge: 'bg-warning-subtle text-warning-text', label: 'High'     },
  medium:   { dot: 'bg-sage-mid', badge: 'bg-sage text-sage-mid',               label: 'Medium'   },
} as const

const RISK_LEGEND = [
  { color: 'bg-danger',  label: 'Critical — Act Now'  },
  { color: 'bg-warning', label: 'Monitor Cost'         },
  { color: 'bg-sage-mid', label: 'Improve Behaviour'  },
  { color: 'bg-parrot',  label: 'Compliant'            },
]

export default function ComplianceRiskPage() {
  const {
    riskBubbles,
    mandateAgents,
    actionBoard,
    byBuFunction,
    bySubBuFunction,
  } = useComplianceRisk()

  // Derive summary stats from data
  const criticalCount    = riskBubbles.filter(b => b.quadrant === 'critical').length
  const totalSpendAtRisk = riskBubbles.reduce((s, b) => s + b.spendAtRisk, 0)
  const totalTrips       = riskBubbles.reduce((s, b) => s + b.tripVolume, 0)

  const buFuncBarData = byBuFunction.map(r => ({
    name: r.name, value: r.compliancePct, pct: Math.round(r.compliancePct * 10) / 10,
  }))
  const subBuFuncBarData = bySubBuFunction.map(r => ({
    name: r.name, value: r.compliancePct, pct: Math.round(r.compliancePct * 10) / 10,
  }))
  const mandateBarData = mandateAgents.map(a => ({
    name: a.agent, value: a.bookings,
  }))

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Risk Matrix & Alerts"
        breadcrumb={['Compliance & Risk', 'Risk Matrix']}
      />

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-sage-border shadow-card p-5 flex flex-col gap-2">
          <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">Critical BUs</p>
          <p className="text-2xl font-bold font-display text-danger">{criticalCount}</p>
          <p className="text-xs text-sage-muted">100% violation rate — immediate action required</p>
        </div>
        <div className="bg-white rounded-2xl border border-sage-border shadow-card p-5 flex flex-col gap-2">
          <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">Total Spend at Risk</p>
          <p className="text-2xl font-bold font-display text-forest">₹{totalSpendAtRisk.toFixed(1)}L</p>
          <p className="text-xs text-sage-muted">Non-compliant trip spend across all BUs</p>
        </div>
        <div className="bg-white rounded-2xl border border-sage-border shadow-card p-5 flex flex-col gap-2">
          <p className="text-xs font-medium text-sage-mid uppercase tracking-wide">Trips Analysed</p>
          <p className="text-2xl font-bold font-display text-forest">{totalTrips.toLocaleString('en-IN')}</p>
          <p className="text-xs text-sage-muted">Across {riskBubbles.length} business units</p>
        </div>
      </div>

      {/* Section A: Risk Matrix */}
      <ChartWrapper
        title="BU Risk Matrix"
        subtitle="Each bubble is one Business Unit · size = trip volume · colour = risk classification"
      >
        <RiskBubbleChart data={riskBubbles} />
        <div className="flex items-center gap-6 mt-1 flex-wrap">
          {RISK_LEGEND.map(item => (
            <span key={item.label} className="flex items-center gap-1.5 text-xs text-sage-mid">
              <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              {item.label}
            </span>
          ))}
        </div>
      </ChartWrapper>

      {/* Section B: Out-of-Mandate */}
      <ChartWrapper
        title="Out-of-Mandate Analysis"
        subtitle="Travel agent booking volume, compliance rate, and refund exposure"
      >
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 items-start">
          <div className="xl:col-span-2">
            <HorizontalBarChart
              data={mandateBarData}
              valueFormatter={(v) => v.toLocaleString('en-IN')}
              height={120}
            />
          </div>
          <div className="xl:col-span-3">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-sage-muted uppercase tracking-wide border-b border-sage-border">
                  <th className="pb-2 pr-4 font-medium">Agent</th>
                  <th className="pb-2 pr-4 font-medium text-right">Bookings</th>
                  <th className="pb-2 pr-4 font-medium text-right">Spend</th>
                  <th className="pb-2 pr-4 font-medium text-right">Compliance</th>
                  <th className="pb-2 font-medium text-right">Refund Rate</th>
                </tr>
              </thead>
              <tbody>
                {mandateAgents.map(agent => (
                  <tr key={agent.agent} className="border-b border-sage-border last:border-0 hover:bg-sage-elevated transition-colors">
                    <td className="py-2.5 pr-4 font-medium text-forest text-xs">{agent.agent}</td>
                    <td className="py-2.5 pr-4 text-right font-mono text-xs">{agent.bookings.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 pr-4 text-right font-mono text-xs">{agent.spend}</td>
                    <td className="py-2.5 pr-4 text-right">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        agent.compliancePct >= 75 ? 'bg-parrot text-forest' :
                        agent.compliancePct >= 60 ? 'bg-warning-subtle text-warning-text' :
                        'bg-danger-subtle text-danger-text'
                      }`}>
                        {agent.compliancePct}%
                      </span>
                    </td>
                    <td className="py-2.5 text-right text-xs text-sage-mid">{agent.refundRate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ChartWrapper>

      {/* Section C: Action Board */}
      <ChartWrapper
        title="Action Board"
        subtitle="Priority actions derived from risk matrix — sorted by impact"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="text-left text-xs text-sage-muted uppercase tracking-wide border-b border-sage-border">
                <th className="pb-2 pr-4 font-medium">Priority</th>
                <th className="pb-2 pr-4 font-medium">Business Unit</th>
                <th className="pb-2 pr-4 font-medium">Issue</th>
                <th className="pb-2 pr-4 font-medium text-right">Trips</th>
                <th className="pb-2 pr-4 font-medium text-right">Cost Impact</th>
                <th className="pb-2 pr-4 font-medium">Suggested Action</th>
                <th className="pb-2 font-medium">Owner</th>
              </tr>
            </thead>
            <tbody>
              {actionBoard.map(item => {
                const cfg = SEVERITY_STYLES[item.priorityLevel]
                return (
                  <tr key={item.priority} className="border-b border-sage-border last:border-0 hover:bg-sage-elevated transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`} />
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.badge}`}>
                          #{item.priority}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 font-medium text-forest text-xs">{item.bu}</td>
                    <td className="py-3 pr-4 text-xs text-sage-mid max-w-[180px]">{item.issue}</td>
                    <td className="py-3 pr-4 text-right font-mono text-xs">{item.tripsAffected.toLocaleString('en-IN')}</td>
                    <td className="py-3 pr-4 text-right font-mono text-xs font-semibold text-forest">{item.costImpact}</td>
                    <td className="py-3 pr-4 text-xs text-sage-mid max-w-[200px]">{item.action}</td>
                    <td className="py-3 text-xs text-sage-muted">{item.owner}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </ChartWrapper>

      {/* Section D: BU Function + Sub-BU */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ChartWrapper
          title="Compliance by BU Function"
          subtitle="Policy adherence by department"
        >
          <HorizontalBarChart
            data={buFuncBarData}
            valueFormatter={(v) => `${v}%`}
            height={200}
            barColor={CHART_COLORS.primary}
          />
        </ChartWrapper>
        <ChartWrapper
          title="Sub-BU Function Compliance"
          subtitle="Granular team-level breakdown"
        >
          <HorizontalBarChart
            data={subBuFuncBarData}
            valueFormatter={(v) => `${v}%`}
            height={268}
            barColor={CHART_COLORS.tertiary}
          />
        </ChartWrapper>
      </div>
    </div>
  )
}
