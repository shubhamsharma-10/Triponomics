// hooks/useHotelAnalytics.ts
// Hotel Analytics hooks — Pages 3.1 / 3.2 / 3.3
// PHASE 1: reads mock directly · PHASE 2: swap to hotelApi.get*()

import {
  // Page 3.1
  hotelSpendKPIs,
  hotelMonthlyTrend,
  hotelByBU,
  hotelBookingMode,
  hotelStarCategory,
  hotelCorpRetail,
  hotelAPBuckets,
  hotelPaymentMode,
  hotelBookingTerm,
  // Page 3.2
  hotelPropertyKPIs,
  hotelChainVolume,
  hotelChainARR,
  hotelStarDeep,
  hotelProperties,
  hotelSubChains,
  hotelAccomTypes,
  hotelARRScatter,
  // Page 3.3
  hotelGeoKPIs,
  hotelCountryMap,
  hotelCityBubbles,
  hotelDrilldown,
  hotelCountryARR,
  hotelRegionSpend,
  hotelCityTable,
} from '@/lib/mock/hotel.mock'

import type { HotelSpendData, HotelPropertyData, HotelGeographyData } from '@/types/analytics'

export function useHotelSpend(): HotelSpendData {
  return {
    kpis:         hotelSpendKPIs,
    monthlyTrend: hotelMonthlyTrend,
    byBU:         hotelByBU,
    bookingMode:  hotelBookingMode,
    starCategory: hotelStarCategory,
    corpRetail:   hotelCorpRetail,
    apBuckets:    hotelAPBuckets,
    paymentMode:  hotelPaymentMode,
    bookingTerm:  hotelBookingTerm,
    isLoading:    false,
    isError:      false,
  }
}

export function useHotelProperty(): HotelPropertyData {
  return {
    kpis:        hotelPropertyKPIs,
    chainVolume: hotelChainVolume,
    chainARR:    hotelChainARR,
    starDeep:    hotelStarDeep,
    properties:  hotelProperties,
    subChains:   hotelSubChains,
    accomTypes:  hotelAccomTypes,
    arrScatter:  hotelARRScatter,
    isLoading:   false,
    isError:     false,
  }
}

export function useHotelGeography(): HotelGeographyData {
  return {
    kpis:        hotelGeoKPIs,
    countryMap:  hotelCountryMap,
    cityBubbles: hotelCityBubbles,
    drilldown:   hotelDrilldown,
    countryARR:  hotelCountryARR,
    regionSpend: hotelRegionSpend,
    cityTable:   hotelCityTable,
    isLoading:   false,
    isError:     false,
  }
}
