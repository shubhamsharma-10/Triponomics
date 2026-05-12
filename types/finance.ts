// types/finance.ts — Finance & Refunds domain types

// ─── Shared ───────────────────────────────────────────────────────────────────

export interface FinanceKPI {
  id:          string
  label:       string
  value:       string
  raw:         number
  delta?:      number
  deltaLabel?: string
  deltaType?:  'percent' | 'share'
  sublabel?:   string
  note?:       string
}

// ─── Page 4.1 — Spend Summary ─────────────────────────────────────────────────

export interface SpendTrendPoint {
  month:       string
  airOriginal: number
  airReissue:  number
  hotel:       number
  refund:      number
}

export interface SankeyNode {
  id:    string
  label: string
  color: string
}

export interface SankeyLink {
  source: string
  target: string
  value:  number
}

export interface SpendSankeyData {
  nodes: SankeyNode[]
  links: SankeyLink[]
}

export interface DomIntMonthPoint {
  month: string
  dom:   number
  intl:  number
}

export interface BUFunctionItem {
  name:  string
  spend: number
}

export interface ReissueMonthPoint {
  month:      string
  count:      number
  valueLakhs: number
}

export interface ReissueBURow {
  bu:            string
  reissueCount:  number
  value:         number
  pctOfOriginal: number
}

export interface SpendSummaryData {
  kpis:        FinanceKPI[]
  spendTrend:  SpendTrendPoint[]
  sankey:      SpendSankeyData
  domInt: {
    domAir:    number
    intAir:    number
    domHotel:  number
    intHotel:  number
    monthly:   DomIntMonthPoint[]
  }
  byBUFunction: BUFunctionItem[]
  reissue: {
    totalValue: number
    totalCount: number
    avgCost:    number
    monthly:    ReissueMonthPoint[]
    byBU:       ReissueBURow[]
  }
}

// ─── Page 4.2 — Refunds & Cancellations ──────────────────────────────────────

export interface RefundKPI {
  id:        string
  label:     string
  value:     string
  raw:       number
  severity?: 'normal' | 'amber' | 'red'
  sublabel?: string
  note?:     string
}

export interface RefundMonthPoint {
  month:      string
  count:      number
  valueLakhs: number
}

export interface RefundByAirlineRow {
  airline:     string
  refundCount: number
  valueLakhs:  number
  refundRate:  number  // % of that airline's original tickets
}

export interface RefundBySegmentPoint {
  month:    string
  domRate:  number
  intlRate: number
}

export interface RefundByBURow {
  bu:            string
  originalCount: number
  refundCount:   number
  refundRate:    number
  valueLakhs:    number
  penaltyLakhs:  number
  netRecovery:   number
  reissueCount:  number
}

export interface TopCancellerRow {
  rank:          number
  name:          string
  bu:            string
  cancellations: number
  cancelRate:    number
  valueLakhs:    number
  penaltyLakhs:  number
  corpPct:       number
}

export interface CreditNoteRow {
  airline:      string
  pendingCount: number
  oldestDate:   string
  pendingValue: number
}

// Inline so mock / hook can use without a circular component import
export interface WaterfallItem {
  name:  string
  value: number   // positive = add, negative = deduct
  type:  'start' | 'add' | 'deduct' | 'total'
  label: string   // formatted display label
}

export interface RefundsCancellationsData {
  kpis:               RefundKPI[]
  monthly:            RefundMonthPoint[]
  cancellationSankey: SpendSankeyData
  waterfallData:      WaterfallItem[]
  waterfallAnnotation: string
  waterfallLegend:    Array<{ color: string; label: string }>
  byAirline:          RefundByAirlineRow[]
  bySegment: {
    domCount:  number
    domValue:  number
    intlCount: number
    intlValue: number
    monthly:   RefundBySegmentPoint[]
  }
  byBU:          RefundByBURow[]
  topCancellers: TopCancellerRow[]
  creditNotes: {
    avgDaysToNote: number
    pendingCount:  number
    byAirline:     CreditNoteRow[]
  }
}

// ─── Page 4.3 — Cost Centre Accountability ───────────────────────────────────

export interface CostCentreKPI {
  id:       string
  label:    string
  value:    string
  raw:      number
  sublabel?: string
}

export interface CostCentreRow {
  code:         string
  bu:           string
  buFunction:   string
  airSpend:     number   // Lakhs
  hotelSpend:   number
  totalSpend:   number
  refundRate:   number   // %
  compliance:   number   // %
  reissues:     number
}

export interface CostCentreTrendPoint {
  month:        string
  [ccCode: string]: number | string  // dynamic keys per top-5 CC
}

export interface ProjectRow {
  code:        string
  bu:          string
  trips:       number
  spend:       number   // Lakhs
  domPct:      number   // %
  intlPct:     number   // %
  refundRate:  number   // %
}

export interface ManagerRow {
  gmc:          string   // GMC1 manager name
  teamMembers:  number
  totalSpend:   number   // Lakhs
  hotelNights:  number
  compliance:   number   // %
  reports:      Array<{
    name:        string
    spend:       number
    nights:      number
    compliance:  number
  }>
}

export interface CostCentreData {
  kpis:         CostCentreKPI[]
  table:        CostCentreRow[]
  trendTop5:    CostCentreTrendPoint[]
  trendCodes:   string[]            // ordered list of the 5 CC codes in trendTop5
  projects:     ProjectRow[]
  managers:     ManagerRow[]
}
