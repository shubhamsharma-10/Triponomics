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
  // Page 2.3 — Traveller Intelligence
  airTravellerKPIs,
  airTopTravellers,
  airTravellerPareto,
  airFrequencyBuckets,
  airComplianceBubbles,
  airNonCompliant,
  airAPBuckets,
  TRAVELLER_POLICY_THRESHOLD_DAYS,
  // Page 2.4 — Airline & Supplier
  airSupplierKPIs,
  airPreferredUtilPct,
  airPreferredUtilTrend,
  airAirlineByVolume,
  airAirlineBySpend,
  airAirlineDetail,
  airAirlineCorpRetail,
  airFscLccSpend,
  airFscLccByRoute,
  airCo2ByBu,
  airCo2Monthly,
  airTotalCo2Kg,
} from '@/lib/mock/air.mock'

import type {
  AirSpendData,
  AirRoutesData,
  AirTravellerData,
  AirSupplierData,
  KPICardData,
} from '@/types/analytics'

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

export function useAirTraveller(): AirTravellerData {
  return {
    kpis:                airTravellerKPIs,
    topTravellers:       airTopTravellers,
    paretoData:          airTravellerPareto,
    frequencyBuckets:    airFrequencyBuckets,
    complianceBubbles:   airComplianceBubbles,
    nonCompliant:        airNonCompliant,
    apBuckets:           airAPBuckets,
    policyThresholdDays: TRAVELLER_POLICY_THRESHOLD_DAYS,
    isLoading:           false,
    isError:             false,
  }
}

export function useAirSupplier(): AirSupplierData {
  return {
    kpis:               airSupplierKPIs,
    preferredUtilPct:   airPreferredUtilPct,
    preferredUtilTrend: airPreferredUtilTrend,
    airlineByVolume:    airAirlineByVolume,
    airlineBySpend:     airAirlineBySpend,
    airlineDetail:      airAirlineDetail,
    airlineCorpRetail:  airAirlineCorpRetail,
    fscLccSpend:        airFscLccSpend,
    fscLccByRoute:      airFscLccByRoute,
    co2ByBu:            airCo2ByBu,
    co2Monthly:         airCo2Monthly,
    totalCo2Kg:         airTotalCo2Kg,
    isLoading:          false,
    isError:            false,
  }
}
