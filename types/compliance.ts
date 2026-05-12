// types/compliance.ts — Compliance & Risk domain types (Pages 5.1 / 5.2 / 5.3)

// ─── Page 5.1 — Compliance Overview ──────────────────────────────────────────

export interface ComplianceKPI {
  id:        string
  label:     string
  value:     string
  raw:       number
  delta?:    number
  severity:  'normal' | 'amber' | 'red' | 'green'
  sublabel?: string
}

export interface ComplianceTrendPoint {
  month:      string
  overall:    number
  air:        number
  hotel:      number
}

export interface ViolationSegment {
  key:    string
  label:  string
  count:  number
  pct:    number
  color:  string
}

export interface BUComplianceRow {
  bu:            string
  totalTrips:    number
  compliant:     number
  compliancePct: number
  risk:          'critical' | 'high' | 'medium' | 'low'
  topViolation:  string
  trend:         'up' | 'down' | 'flat'
}

export interface SegmentCompliancePoint {
  month:  string
  dom:    number
  intl:   number
}

export interface APBucketData {
  bucket:   string
  count:    number
  isPolicy: boolean
}

export interface ComplianceOverviewData {
  kpis:         ComplianceKPI[]
  trend:        ComplianceTrendPoint[]
  violations:   ViolationSegment[]
  buTable:      BUComplianceRow[]
  segmentCards: {
    domPct:  number
    intlPct: number
    monthly: SegmentCompliancePoint[]
  }
  apDistribution: {
    buckets:           APBucketData[]
    policyThreshold:   number
    avgDays:           number
    belowThresholdPct: number
  }
}

// ─── Page 5.2 — Violation Drilldown ──────────────────────────────────────────

export interface DrilldownKPI {
  id:       string
  label:    string
  value:    string
  delta?:   number
  sublabel?: string
}

// Tab 1 — Last-Minute Booking
export interface LMOffenderRow {
  name:    string
  bu:      string
  trips:   number
  avgAP:   number
  premium: string
}
export interface LastMinuteTabData {
  kpis:           DrilldownKPI[]
  monthlyTrend:   Array<{ month: string; pct: number }>
  byBU:           Array<{ name: string; value: number }>
  byRoute:        Array<{ name: string; value: number }>
  costByBucket:   Array<{ bucket: string; avgFare: number }>
  topOffenders:   LMOffenderRow[]
}

// Tab 2 — Non-Preferred Airline
export interface AirlineCorpRetailRow { airline: string; corp: number; retail: number }
export interface NPDetailRow          { name: string; airline: string; route: string; retail: string; corp: string; delta: string }
export interface NonPreferredTabData {
  kpis:          DrilldownKPI[]
  preferredPct:  number
  targetPct:     number
  byAirline:     AirlineCorpRetailRow[]
  byBU:          Array<{ name: string; value: number }>
  monthlyTrend:  Array<{ month: string; pct: number }>
  detailTable:   NPDetailRow[]
}

// Tab 3 — Premium Class
export interface ClassMixPoint    { month: string; economy: number; business: number; first: number; premiumEco: number }
export interface ATPCompareRow    { route: string; economy: number; business: number }
export interface PremiumTravellerRow { name: string; bu: string; business: number; first: number; spend: string }
export interface PremiumClassTabData {
  kpis:          DrilldownKPI[]
  classTrend:    ClassMixPoint[]
  byBU:          Array<{ name: string; value: number }>
  byRoute:       Array<{ name: string; value: number }>
  byTraveller:   PremiumTravellerRow[]
  atpComparison: ATPCompareRow[]
}

// Tab 4 — Off-Policy Hotel
export interface HotelDetailRow { property: string; city: string; retail: number; corp: number; retailPct: number; arr: string }
export interface OffPolicyHotelTabData {
  kpis:              DrilldownKPI[]
  corpRetailTrend:   Array<{ month: string; corp: number; retail: number }>
  byBU:              Array<{ name: string; value: number }>
  byCity:            Array<{ name: string; value: number }>
  bookingModeTrend:  Array<{ month: string; online: number; offline: number }>
  hotelTable:        HotelDetailRow[]
}

export interface ViolationDrilldownData {
  lastMinute:     LastMinuteTabData
  nonPreferred:   NonPreferredTabData
  premiumClass:   PremiumClassTabData
  offPolicyHotel: OffPolicyHotelTabData
}

// ─── Page 5.3 — Risk Matrix & Alerts ─────────────────────────────────────────

export interface RiskBubble {
  bu:           string
  violationPct: number   // x-axis: % of trips non-compliant
  spendAtRisk:  number   // y-axis: ₹ spend at risk (lakhs)
  tripVolume:   number   // bubble size
  topViolation: string
  quadrant:     'critical' | 'monitor-cost' | 'improve-behaviour' | 'compliant'
}

export interface MandateAgentRow {
  agent:         string
  bookings:      number
  spend:         string
  compliancePct: number
  refundRate:    number
}

export interface ActionRow {
  priority:       number
  priorityLevel:  'critical' | 'high' | 'medium'
  bu:             string
  issue:          string
  tripsAffected:  number
  costImpact:     string
  action:         string
  owner:          string
}

export interface FunctionComplianceRow {
  name:          string
  compliancePct: number
  trips:         number
}

export interface RiskMatrixData {
  riskBubbles:       RiskBubble[]
  mandateAgents:     MandateAgentRow[]
  actionBoard:       ActionRow[]
  byBuFunction:      FunctionComplianceRow[]
  bySubBuFunction:   FunctionComplianceRow[]
}
