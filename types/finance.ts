// types/finance.ts — Finance & Refunds domain types

// ─── Shared ───────────────────────────────────────────────────────────────────

export interface FinanceKPI {
  id:         string
  label:      string
  value:      string
  raw:        number
  delta?:     number
  deltaLabel?: string
  deltaType?: 'percent' | 'share'
  sublabel?:  string
  note?:      string      // e.g. "data gap" callout
}

// ─── Page 4.1 — Spend Summary ─────────────────────────────────────────────────

export interface SpendTrendPoint {
  month:       string
  airOriginal: number   // in Lakhs
  airReissue:  number
  hotel:       number
  refund:      number   // positive — shown as deduction line
}

// Sankey node / link types
export interface SankeyNode {
  id:    string
  label: string
  color: string
}

export interface SankeyLink {
  source: string
  target: string
  value:  number   // in Lakhs
}

export interface SpendSankeyData {
  nodes: SankeyNode[]
  links: SankeyLink[]
}

export interface DomIntMonthPoint {
  month:  string
  dom:    number   // Lakhs
  intl:   number
}

export interface BUFunctionItem {
  name:  string
  spend: number   // Lakhs
}

export interface ReissueMonthPoint {
  month:   string
  count:   number
  valueLakhs: number
}

export interface ReissueBURow {
  bu:            string
  reissueCount:  number
  value:         number   // Lakhs
  pctOfOriginal: number   // %
}

export interface SpendSummaryData {
  kpis:         FinanceKPI[]
  spendTrend:   SpendTrendPoint[]
  sankey:       SpendSankeyData
  domInt: {
    domAir:     number
    intAir:     number
    domHotel:   number
    intHotel:   number
    monthly:    DomIntMonthPoint[]
  }
  byBUFunction: BUFunctionItem[]
  reissue: {
    totalValue:    number   // Lakhs
    totalCount:    number
    avgCost:       number   // INR per reissue
    monthly:       ReissueMonthPoint[]
    byBU:          ReissueBURow[]
  }
}
