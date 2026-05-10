// lib/mock/air.mock.ts
// Drives: app/(dashboard)/dashboard/air/spend/page.tsx
// Spec:   docs/air_analytics_spec.md  §Page 2.1
// Hook:   hooks/useAirAnalytics.ts
//
// Real data context (Demo_Data.xlsx — 21,261 records):
//   Total Air Spend: ₹84.2 Cr  |  Tickets (orig+reissue): 18,240  |  Avg ATP: ₹39,610
//   DOM: ₹42.7 Cr (50.7%)     |  INT: ₹41.5 Cr (49.3%)
//   FSC: 8,510 (51%)           |  LCC: 8,209 (49%)
//   Corp: 17,469 (82%)         |  Retail: 3,792 (18%)
//   ONE_WAY: 15,876 (87%)      |  ROUNDTRIP: 2,364 (13%)

import type {
  AirKPI,
  MonthlySpendPoint,
  BUSpendItem,
  CabinClassItem,
  FSCLCCPoint,
  CorpRetailPoint,
  RoutingTypeSummary,
  TravelAgentItem,
} from '@/types/analytics'

// ─── Section A — KPI Row ─────────────────────────────────────────────────────

export const airKPIs: AirKPI[] = [
  {
    id:        'total-spend',
    label:     'Total Air Spend',
    value:     842000000,
    formatted: '₹84.2 Cr',
    delta:     +8.4,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:  'Orig + Reissue invoices',
  },
  {
    id:        'total-tickets',
    label:     'Total Tickets',
    value:     18240,
    formatted: '18,240',
    delta:     +5.2,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:  '17,429 Original · 811 Reissue',
  },
  {
    id:        'avg-ticket-price',
    label:     'Avg Ticket Price',
    value:     39610,
    formatted: '₹39,610',
    delta:     +3.0,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:  'SUM(TOT_FARE) / COUNT(INV_NO)',
  },
  {
    id:        'domestic-spend',
    label:     'Domestic Spend',
    value:     427000000,
    formatted: '₹42.7 Cr',
    delta:     50.7,
    deltaLabel: 'of total spend',
    deltaType:  'share',
    sublabel:  '9,721 domestic tickets',
  },
  {
    id:        'international-spend',
    label:     'International Spend',
    value:     415000000,
    formatted: '₹41.5 Cr',
    delta:     49.3,
    deltaLabel: 'of total spend',
    deltaType:  'share',
    sublabel:  '8,519 international tickets',
  },
]

// ─── Section B — Monthly Spend Trend (Jan–Dec 2023) ──────────────────────────
// Values in Crore (₹Cr). Prior year = Jan–Dec 2022 totals.

export const airMonthlyTrend: MonthlySpendPoint[] = [
  { month: "Jan '23", domestic: 3.2, international: 3.0, priorYear: 5.2 },
  { month: "Feb '23", domestic: 3.0, international: 2.8, priorYear: 4.8 },
  { month: "Mar '23", domestic: 4.1, international: 3.9, priorYear: 6.6 },
  { month: "Apr '23", domestic: 3.2, international: 3.1, priorYear: 5.2 },
  { month: "May '23", domestic: 2.9, international: 2.8, priorYear: 4.8 },
  { month: "Jun '23", domestic: 3.1, international: 3.0, priorYear: 5.1 },
  { month: "Jul '23", domestic: 3.5, international: 3.4, priorYear: 5.7 },
  { month: "Aug '23", domestic: 3.4, international: 3.3, priorYear: 5.6 },
  { month: "Sep '23", domestic: 3.8, international: 3.7, priorYear: 6.2 },
  { month: "Oct '23", domestic: 4.2, international: 4.1, priorYear: 6.9 },
  { month: "Nov '23", domestic: 3.9, international: 3.8, priorYear: 6.3 },
  { month: "Dec '23", domestic: 4.4, international: 4.6, priorYear: 7.4 },
]

// ─── Section C — Spend by Business Unit ──────────────────────────────────────

export const airByBU: BUSpendItem[] = [
  { name: 'ABC Services Ltd',       spend: 24.1, pctOfTotal: 28.6 },
  { name: 'Global Tech Pvt Ltd',    spend: 16.8, pctOfTotal: 19.9 },
  { name: 'Mfg Division',           spend: 11.4, pctOfTotal: 13.5 },
  { name: 'ABC Transformation',     spend:  5.4, pctOfTotal:  6.4 },
  { name: 'Sales North',            spend:  8.9, pctOfTotal: 10.6 },
  { name: 'Sales South',            spend:  6.7, pctOfTotal:  8.0 },
  { name: 'R&D',                    spend:  5.1, pctOfTotal:  6.1 },
  { name: 'Finance & Ops',          spend:  3.4, pctOfTotal:  4.0 },
  { name: 'HR & Admin',             spend:  2.4, pctOfTotal:  2.8 },
]

// ─── Section C — Spend by Cabin Class ────────────────────────────────────────

export const airByCabin: CabinClassItem[] = [
  { name: 'Economy',         tickets: 20195, spend: 52.0, spendPct: 61.8, ticketPct: 94.8 },
  { name: 'Business',        tickets:   761, spend: 18.5, spendPct: 22.0, ticketPct:  3.6 },
  { name: 'Premium Economy', tickets:   283, spend:  8.4, spendPct:  9.9, ticketPct:  1.3 },
  { name: 'First',           tickets:    22, spend:  4.3, spendPct:  5.1, ticketPct:  0.1 },
]

// ─── Section D — FSC vs LCC Monthly Trend ────────────────────────────────────
// Values are ticket counts per month.

export const airFSCLCC: FSCLCCPoint[] = [
  { month: "Jan '23", fsc: 620, lcc: 600 },
  { month: "Feb '23", fsc: 600, lcc: 580 },
  { month: "Mar '23", fsc: 750, lcc: 720 },
  { month: "Apr '23", fsc: 660, lcc: 640 },
  { month: "May '23", fsc: 620, lcc: 600 },
  { month: "Jun '23", fsc: 660, lcc: 640 },
  { month: "Jul '23", fsc: 710, lcc: 690 },
  { month: "Aug '23", fsc: 700, lcc: 680 },
  { month: "Sep '23", fsc: 760, lcc: 740 },
  { month: "Oct '23", fsc: 800, lcc: 780 },
  { month: "Nov '23", fsc: 740, lcc: 720 },
  { month: "Dec '23", fsc: 890, lcc: 819 },
]

// ─── Section D — Corp vs Retail Fare Trend ───────────────────────────────────
// Values in Crore (₹Cr).
// Corp total: ~₹69.0 Cr (82%) · Retail total: ~₹15.2 Cr (18%)

export const airCorpRetail: CorpRetailPoint[] = [
  { month: "Jan '23", corp: 4.8, retail: 1.3 },
  { month: "Feb '23", corp: 4.6, retail: 1.2 },
  { month: "Mar '23", corp: 6.2, retail: 1.6 },
  { month: "Apr '23", corp: 5.4, retail: 1.0 },
  { month: "May '23", corp: 4.7, retail: 1.0 },
  { month: "Jun '23", corp: 5.2, retail: 0.9 },
  { month: "Jul '23", corp: 5.8, retail: 1.2 },
  { month: "Aug '23", corp: 5.6, retail: 1.1 },
  { month: "Sep '23", corp: 6.1, retail: 1.4 },
  { month: "Oct '23", corp: 6.4, retail: 1.7 },
  { month: "Nov '23", corp: 6.1, retail: 1.5 },
  { month: "Dec '23", corp: 6.0, retail: 1.3 },
]

// ─── Section E — Routing Type ─────────────────────────────────────────────────

export const airRoutingType: RoutingTypeSummary = {
  oneWay:       15876,
  roundTrip:     2364,
  oneWayPct:    87.0,
  roundTripPct: 13.0,
  trend: [
    { month: "Jan '23", oneWay: 1200, roundTrip: 180 },
    { month: "Feb '23", oneWay: 1150, roundTrip: 170 },
    { month: "Mar '23", oneWay: 1500, roundTrip: 230 },
    { month: "Apr '23", oneWay: 1350, roundTrip: 200 },
    { month: "May '23", oneWay: 1200, roundTrip: 180 },
    { month: "Jun '23", oneWay: 1300, roundTrip: 200 },
    { month: "Jul '23", oneWay: 1380, roundTrip: 210 },
    { month: "Aug '23", oneWay: 1360, roundTrip: 200 },
    { month: "Sep '23", oneWay: 1500, roundTrip: 230 },
    { month: "Oct '23", oneWay: 1600, roundTrip: 240 },
    { month: "Nov '23", oneWay: 1480, roundTrip: 220 },
    { month: "Dec '23", oneWay: 1856, roundTrip: 304 },
  ],
}

// ─── Section E — Travel Agent Breakdown ──────────────────────────────────────

export const airTravelAgents: TravelAgentItem[] = [
  { name: 'Demo TMC 3', tickets: 15545, corpPct: 84 },
  { name: 'Demo TMC 2', tickets:  1956, corpPct: 71 },
  { name: 'Demo TMC 1', tickets:   739, corpPct: 62 },
]
