// hooks/useAirAnalytics.ts
// PHASE 1: reads mock directly — no network call
// PHASE 2: swap to airApi.getSpend(filters) — change only this file

import {
  airKPIs,
  airMonthlyTrend,
  airByBU,
  airByCabin,
  airFSCLCC,
  airCorpRetail,
  airRoutingType,
  airTravelAgents,
} from '@/lib/mock/air.mock'
import type { AirSpendData } from '@/types/analytics'

export function useAirSpend(): AirSpendData {
  return {
    kpis:         airKPIs,
    monthlyTrend: airMonthlyTrend,
    byBU:         airByBU,
    byCabin:      airByCabin,
    fscLcc:       airFSCLCC,
    corpRetail:   airCorpRetail,
    routingType:  airRoutingType,
    travelAgents: airTravelAgents,
    isLoading:    false,
    isError:      false,
  }
}
