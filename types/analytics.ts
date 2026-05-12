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

// ─── Generic KPI Card (used by KPICard component across all modules) ──────────

export interface KPICardData {
  id:          string
  label:       string
  value:       string       // pre-formatted display string
  delta?:      number
  deltaLabel?: string
  deltaType?:  'percent' | 'share'
  sublabel?:   string
}

// ─── Air Spend hook return shape ──────────────────────────────────────────────

export interface AirSpendData {
  kpis:         KPICardData[]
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

// ─── Air Route Intelligence (Page 2.2) ───────────────────────────────────────

export interface RouteDetail {
  route:          string         // "DEL → BOM"
  origin:         string         // airport code
  dest:           string         // airport code
  segment:        'DOM' | 'INT'
  trips:          number
  totalSpendCr:   number         // spend in Cr
  avgATP:         number         // average ticket price in INR
  corpPct:        number         // 0–100
  avgAdvanceDays: number
  topAirline:     string
}

export interface RouteArc {
  id:      string
  origin:  string
  dest:    string
  trips:   number
  segment: 'DOM' | 'INT'
}

export interface ATPCell {
  origin: string
  dest:   string
  atp:    number | null   // null = no direct route / same city
}

export interface ATPHeatmapData {
  origins:      string[]
  destinations: string[]
  cells:        ATPCell[]
}

export interface RouteSpendItem {
  route: string
  spend: number    // in Cr
  pct:   number    // % of total
}

export interface DomIntMonthlyPoint {
  month:         string
  domestic:      number   // trip count
  international: number   // trip count
}

export interface AirRoutesData {
  kpis:             KPICardData[]
  routeDetails:     RouteDetail[]
  routeArcs:        RouteArc[]
  atpHeatmap:       ATPHeatmapData
  topRoutesBySpend: RouteSpendItem[]
  domIntMonthly:    DomIntMonthlyPoint[]
  isLoading:        boolean
  isError:          boolean
}

// ─── Air Traveller Intelligence (Page 2.3) ────────────────────────────────────

// Section B — Top Travellers Table
export interface TravellerRow {
  rank:           number
  name:           string
  bu:             string
  buFunction:     string
  totalTrips:     number
  totalSpendCr:   number       // spend in Crore
  avgATP:         number       // average ticket price ₹
  domTrips:       number
  intTrips:       number
  compliancePct:  number       // 0–100 corp fare %
  avgAdvanceDays: number
  corpFarePct:    number       // 0–100
}

// Section C Left — Pareto (spend concentration)
export interface ParetoPoint {
  name:          string      // traveller name (abbreviated for chart)
  spend:         number      // spend in Cr
  cumulativePct: number      // running cumulative % of total spend
}

// Section C Right — Trip frequency histogram
export interface FrequencyBucket {
  bucket:  string    // e.g. "1 trip", "2-5", "6-10" …
  count:   number    // number of travellers in this bucket
}

// Section D — Compliance scatter (bubble chart)
export interface ComplianceBubble {
  name:          string
  avgAdvanceDays: number   // X-axis
  totalSpendCr:  number   // Y-axis
  trips:         number   // bubble size
  corpFarePct:   number   // colour 0–100
  bu:            string
}

// Section E Left — Non-compliant travellers
export interface NonCompliantTraveller {
  name:              string
  bu:                string
  nonCompliantTrips: number
  avgAdvanceDays:    number
  costPremiumCr:     number   // extra spend vs compliant avg
}

// Section E Right — AP distribution histogram
export interface APBucket {
  bucket:  string   // e.g. "Same-day", "1-3 days" …
  count:   number   // number of tickets
  isPolicy: boolean // whether this bucket is >= policy threshold
}

// Hook return shape
export interface AirTravellerData {
  kpis:               KPICardData[]
  topTravellers:      TravellerRow[]
  paretoData:         ParetoPoint[]
  frequencyBuckets:   FrequencyBucket[]
  complianceBubbles:  ComplianceBubble[]
  nonCompliant:       NonCompliantTraveller[]
  apBuckets:          APBucket[]
  policyThresholdDays: number
  isLoading:          boolean
  isError:            boolean
}

// ─── Air Airline & Supplier (Page 2.4) ────────────────────────────────────────

// Section C — Airline ranking
export interface AirlineVolumeItem {
  name:        string
  tickets:     number
  preferred:   boolean   // corp fare majority → drives bar colour
}

export interface AirlineSpendItem {
  name:    string
  spend:   number   // ₹Cr
  pct:     number   // % of total spend
}

// Section D — Airline detail table
export interface AirlineDetailRow {
  name:           string
  type:           'FSC' | 'LCC'
  alliance:       string      // 'Star Alliance' | 'oneworld' | 'SkyTeam' | 'None'
  preferred:      boolean
  tickets:        number
  totalSpendCr:   number
  walletSharePct: number
  avgATP:         number      // ₹
  corpFarePct:    number      // 0–100
  avgAdvanceDays: number
  refundRatePct:  number      // 0–100
}

// Section E — Corp vs Retail grouped bars
export interface AirlineCorpRetailItem {
  name:   string
  corp:   number   // ₹Cr
  retail: number   // ₹Cr
}

// Section F — FSC/LCC monthly spend (reuses FSCLCCPoint shape but spend not count)
export interface FscLccSpendPoint {
  month: string
  fsc:   number   // spend ₹Cr
  lcc:   number   // spend ₹Cr
}

// Section F Right — FSC/LCC stacked by route
export interface FscLccRoutePoint {
  route:  string
  fsc:    number   // ₹Cr
  lcc:    number   // ₹Cr
}

// Section G — CO₂
export interface Co2ByBuItem {
  name:   string
  co2Kg:  number
}

export interface Co2MonthlyPoint {
  month:  string
  co2Kg:  number
}

// Section B — preferred utilisation monthly trend
export interface PreferredUtilPoint {
  month:   string
  corpPct: number   // 0–100
}

// Hook return shape
export interface AirSupplierData {
  kpis:                KPICardData[]
  preferredUtilPct:    number
  preferredUtilTrend:  PreferredUtilPoint[]
  airlineByVolume:     AirlineVolumeItem[]
  airlineBySpend:      AirlineSpendItem[]
  airlineDetail:       AirlineDetailRow[]
  airlineCorpRetail:   AirlineCorpRetailItem[]
  fscLccSpend:         FscLccSpendPoint[]
  fscLccByRoute:       FscLccRoutePoint[]
  co2ByBu:             Co2ByBuItem[]
  co2Monthly:          Co2MonthlyPoint[]
  totalCo2Kg:          number
  isLoading:           boolean
  isError:             boolean
}

// ═══════════════════════════════════════════════════════════════════════════════
// Hotel Analytics — Page 3.1 Spend Overview
// ═══════════════════════════════════════════════════════════════════════════════

// Section B — Monthly spend + nights trend
export interface HotelMonthlyPoint {
  month:         string
  domestic:      number   // ₹L (lakh)
  international: number   // ₹L
  nights:        number   // total nights
  priorYear:     number   // ₹L prior year total
}

// Section C Left — Spend by BU
export interface HotelBUItem {
  name:       string
  spend:      number   // ₹L
  bookings:   number
  corpPct:    number   // 0–100
}

// Section C Right — Booking mode
export interface HotelBookingModePoint {
  month:   string
  online:  number   // booking count
  offline: number
}

export interface HotelBookingModeSummary {
  onlineCount:  number
  offlineCount: number
  onlinePct:    number
  offlinePct:   number
  trend:        HotelBookingModePoint[]
}

// Section D Left — Star category treemap
export interface HotelStarItem {
  name:      string    // '5 Star' | '4 Star' | '3 Star' | 'Guest House'
  bookings:  number
  spend:     number    // ₹L
  spendPct:  number    // % of total
  nights:    number
}

// Section D Right — Corp vs Retail trend (reuses CorpRetailPoint shape)
// (already defined as CorpRetailPoint in air types — reuse)

// Section E Left — Advance purchase histogram (reuses APBucket — already defined)

// Section E Right — Payment mode + booking term
export interface HotelPaymentItem {
  name:  string
  count: number
}

export interface HotelBookingTermItem {
  name:  string
  count: number
}

// Hotel Spend page hook return
export interface HotelSpendData {
  kpis:          KPICardData[]
  monthlyTrend:  HotelMonthlyPoint[]
  byBU:          HotelBUItem[]
  bookingMode:   HotelBookingModeSummary
  starCategory:  HotelStarItem[]
  corpRetail:    CorpRetailPoint[]   // reuse air type — same shape
  apBuckets:     APBucket[]         // reuse air type — same shape
  paymentMode:   HotelPaymentItem[]
  bookingTerm:   HotelBookingTermItem[]
  isLoading:     boolean
  isError:       boolean
}

// ═══════════════════════════════════════════════════════════════════════════════
// Hotel Analytics — Page 3.2 Property Intelligence
// ═══════════════════════════════════════════════════════════════════════════════

// Section B — Hotel chain ranking
export interface HotelChainVolumeItem {
  name:      string
  bookings:  number
  spendL:    number   // ₹ lakh
  corpPct:   number   // 0–100
}

export interface HotelChainARRItem {
  name:    string
  arr:     number    // ₹ per night (spend/nights)
  nights:  number
}

// Section C — Star category deep-dive (grouped metrics)
export interface HotelStarDeepItem {
  name:      string   // '5 Star' | '4 Star' | '3 Star' | 'Guest House'
  bookings:  number
  nights:    number
  spendL:    number   // ₹ lakh
  arr:       number   // ₹/night
}

// Section D — Property detail table
export interface HotelPropertyRow {
  name:           string
  chain:          string
  subChain:       string
  city:           string
  country:        string
  star:           '5 Star' | '4 Star' | '3 Star' | 'Guest House'
  bookings:       number
  nights:         number
  spendL:         number   // ₹ lakh
  arr:            number   // ₹/night
  corpPct:        number   // 0–100
  avgAdvanceDays: number
}

// Section E — Sub-chain + Accommodation type
export interface HotelSubChainItem {
  name:      string
  bookings:  number
  spendL:    number
}

export interface HotelAccomTypeItem {
  name:      string
  bookings:  number
  spendL:    number
}

// Section F — ARR vs AP scatter
export interface HotelARRScatterPoint {
  advanceDays: number   // X
  arr:         number   // Y (₹/night)
  isCorporate: boolean  // colour
  city:        string   // tooltip
}

// Hook return shape
export interface HotelPropertyData {
  kpis:          KPICardData[]
  chainVolume:   HotelChainVolumeItem[]
  chainARR:      HotelChainARRItem[]
  starDeep:      HotelStarDeepItem[]
  properties:    HotelPropertyRow[]
  subChains:     HotelSubChainItem[]
  accomTypes:    HotelAccomTypeItem[]
  arrScatter:    HotelARRScatterPoint[]
  isLoading:     boolean
  isError:       boolean
}

// ═══════════════════════════════════════════════════════════════════════════════
// Hotel Analytics — Page 3.3 Geography Intelligence
// ═══════════════════════════════════════════════════════════════════════════════

// Section B — Choropleth + city bubbles
export interface HotelCountryMapItem {
  country:    string   // ISO3 code e.g. 'IND', 'GBR'
  countryName: string  // display name
  bookings:   number
  nights:     number
  spendL:     number   // ₹ lakh
  arr:        number   // ₹/night
  corpPct:    number
}

export interface HotelCityBubble {
  city:       string
  country:    string
  lat:        number
  lng:        number
  bookings:   number
  spendL:     number
  topChain:   string
}

// Section C — Region → Country → City drilldown
export interface HotelRegionRow {
  region:     string
  country:    string
  city:       string
  bookings:   number
  nights:     number
  spendL:     number
  arr:        number
  corpPct:    number
  avgAdvDays: number
}

// Section D Left — ARR by Country
export interface HotelCountryARRItem {
  country:  string
  arr:      number
  bookings: number
}

// Section D Right — Spend by Region (Donut)
export interface HotelRegionSpendItem {
  name:    string  // region name
  spendL:  number
}

// Section E — City intelligence table
export interface HotelCityTableRow {
  city:       string
  country:    string
  region:     string
  bookings:   number
  nights:     number
  spendL:     number
  arr:        number
  topChain:   string
  corpPct:    number
}

// Hook return
export interface HotelGeographyData {
  kpis:          KPICardData[]
  countryMap:    HotelCountryMapItem[]
  cityBubbles:   HotelCityBubble[]
  drilldown:     HotelRegionRow[]
  countryARR:    HotelCountryARRItem[]
  regionSpend:   HotelRegionSpendItem[]
  cityTable:     HotelCityTableRow[]
  isLoading:     boolean
  isError:       boolean
}

// ═══════════════════════════════════════════════════════════════════════════════
// Executive Overview — Programme Command Center
// ═══════════════════════════════════════════════════════════════════════════════

export interface ProgrammeHealthCard {
  id:          string
  label:       string
  value:       number
  formatted:   string
  delta:       number | null
  deltaLabel:  string | null
  deltaInverse: boolean        // true = rising is bad (e.g. refund rate)
  sublabel:    string
  status:      StatusColor
  drilldown:   string | null
  preFilter:   PreFilter | null
}

export interface AnomalyAlert {
  id:        string
  severity:  AlertSeverity
  title:     string
  detail:    string
  module:    'Air' | 'Hotel' | 'Finance' | 'Compliance' | 'System'
  drilldown: string
  preFilter: PreFilter
}

export interface SavingsWaterfallSummary {
  currentSpend:   number
  optimisedSpend: number
  totalSavings:   number
}

export interface SavingsLever {
  id:            string
  icon:          string        // Lucide icon name
  label:         string
  description:   string
  savingsINR:    number
  tripsAffected: number
  compliancePct: number
  drilldown:     string
  preFilter:     PreFilter
}

export interface BuRiskBubble {
  bu:            string
  compliancePct: number
  spendINR:      number
  tripCount:     number
  topViolation:  string
  riskZone:      RiskZone
  drilldown:     string
  preFilter:     PreFilter
}

export interface CrossModuleInsight {
  id:      string
  icon:    string
  type:    InsightType
  title:   string
  body:    string
  sources: string[]
  actions: Array<{ label: string; drilldown: string; preFilter: PreFilter }>
}

export interface SpendPulseItem {
  id:        string
  label:     string
  unit:      'INR' | 'percent' | 'count'
  current:   number
  delta:     number
  status:    StatusColor
  drilldown: string
  points:    number[]   // exactly 6 values — last 6 months
}

export interface OverviewData {
  healthCards:      ProgrammeHealthCard[]
  anomalyAlerts:    AnomalyAlert[]
  savingsWaterfall: SavingsWaterfallSummary
  savingsLevers:    SavingsLever[]
  riskBubbles:      BuRiskBubble[]
  insights:         CrossModuleInsight[]
  spendPulse:       SpendPulseItem[]
  isLoading:        boolean
  isError:          boolean
}
