// hooks/useOverviewData.ts
// PHASE 1: reads mock directly — no network call
// PHASE 2: swap body for overviewApi.get(filters) + useQuery

import {
  programmeHealthCards,
  anomalyAlerts,
  savingsWaterfall,
  savingsLevers,
  buRiskBubbles,
  crossModuleInsights,
  spendPulse,
} from '@/lib/mock/overview.mock'
import { useFilterStore } from '@/store/filterStore'
import type { OverviewData } from '@/types/analytics'

export function useOverviewData(): OverviewData {
  const { departments } = useFilterStore()

  const filteredAlerts = anomalyAlerts
    .filter(a => departments.length === 0 || departments.includes(a.preFilter.bu ?? ''))
    .slice(0, 8)

  const filteredBubbles = buRiskBubbles
    .filter(b => departments.length === 0 || departments.includes(b.bu))

  return {
    healthCards:      programmeHealthCards,
    anomalyAlerts:    filteredAlerts,
    savingsWaterfall,
    savingsLevers,
    riskBubbles:      filteredBubbles,
    insights:         crossModuleInsights,
    spendPulse,
    isLoading:        false,
    isError:          false,
  }
}
