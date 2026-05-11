// hooks/useAirAnalytics.ts
// PHASE 1: reads mock directly — no network call
// PHASE 2: swap to airApi.get*() — change only this file

import {
  airKPIs,
  airMonthlyTrend,
  airByBU,
  airByCabin,
  airFSCLCC,
  airCorpRetail,
  airRoutingType,
  airTravelAgents,
  airRouteKPIs,
  airRouteDetails,
  airRouteArcs,
  airATPHeatmap,
  airTopRoutesBySpend,
  airDomIntMonthly,
} from '@/lib/mock/air.mock'
import type { AirSpendData, AirRoutesData, KPICardData } from '@/types/analytics'

export function useAirSpend(): AirSpendData {
  return {
    kpis: airKPIs.map((k): KPICardData => ({
      id:         k.id,
      label:      k.label,
      value:      k.formatted,
      delta:      k.delta,
      deltaLabel: k.deltaLabel,
      deltaType:  k.deltaType,
      sublabel:   k.sublabel,
    })),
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

export function useAirRoutes(): AirRoutesData {
  return {
    kpis:             airRouteKPIs,
    routeDetails:     airRouteDetails,
    routeArcs:        airRouteArcs,
    atpHeatmap:       airATPHeatmap,
    topRoutesBySpend: airTopRoutesBySpend,
    domIntMonthly:    airDomIntMonthly,
    isLoading:        false,
    isError:          false,
  }
}
