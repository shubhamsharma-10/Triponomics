// types/analytics.ts — Analytics domain types

// ─── Shared ───────────────────────────────────────────────────────────────────

export type StatusColor  = 'green' | 'amber' | 'red' | 'neutral'
export type RiskZone     = 'act-now' | 'monitor' | 'on-track'
export type InsightType  = 'savings' | 'risk' | 'trend' | 'anomaly'
export type AlertSeverity = 'red' | 'amber' | 'blue'

export interface PreFilter {
  dateRange?:  boolean
  bu?:         string
  month?:      string
  corpRetail?: 'corp' | 'retail'
  apWindow?:   'last-minute' | 'early'
  route?:      string
  tab?:        string
}

// ─── Air Spend Overview (Page 2.1) ────────────────────────────────────────────

export interface AirKPI {
  id:          string
  label:       string
  value:       number       // raw INR (rupees)
  formatted:   string       // pre-formatted display string
  delta:       number       // e.g. +12.4 or -8.3 (percent or value depending on deltaType)
  deltaLabel:  string       // e.g. "vs prior period" or "of total"
  deltaType:   'percent' | 'share'
  sublabel?:   string       // optional secondary label
}

// Section B — Monthly Spend Trend
export interface MonthlySpendPoint {
  month:        string   // "Jan '23"
  domestic:     number   // spend in Cr
  international: number  // spend in Cr
  priorYear:    number   // prior year total in Cr
}

// Section C — Spend by BU
export interface BUSpendItem {
  name:       string
  spend:      number    // spend in Cr
  pctOfTotal: number    // 0–100
}

// Section C — Spend by Cabin Class
export interface CabinClassItem {
  name:       string
  tickets:    number
  spend:      number    // spend in Cr
  spendPct:   number    // % of total spend
  ticketPct:  number    // % of total tickets
}

// Section D — FSC vs LCC Monthly Trend
export interface FSCLCCPoint {
  month: string
  fsc:   number   // ticket count
  lcc:   number   // ticket count
}

// Section D — Corp vs Retail Fare Trend
export interface CorpRetailPoint {
  month:  string
  corp:   number  // spend in Cr
  retail: number  // spend in Cr
}

// Section E — Routing Type
export interface RoutingTypeTrendPoint {
  month:     string
  oneWay:    number  // ticket count
  roundTrip: number  // ticket count
}

export interface RoutingTypeSummary {
  oneWay:       number  // total ticket count
  roundTrip:    number
  oneWayPct:    number  // 0–100
  roundTripPct: number
  trend:        RoutingTypeTrendPoint[]
}

// Section E — Travel Agent
export interface TravelAgentItem {
  name:     string
  tickets:  number
  corpPct:  number  // 0–100
}

// ─── Air Spend hook return shape ──────────────────────────────────────────────

export interface AirSpendData {
  kpis:         AirKPI[]
  monthlyTrend: MonthlySpendPoint[]
  byBU:         BUSpendItem[]
  byCabin:      CabinClassItem[]
  fscLcc:       FSCLCCPoint[]
  corpRetail:   CorpRetailPoint[]
  routingType:  RoutingTypeSummary
  travelAgents: TravelAgentItem[]
  isLoading:    boolean
  isError:      boolean
}
