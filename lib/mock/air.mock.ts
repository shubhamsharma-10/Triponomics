// lib/mock/air.mock.ts
// Drives: app/(dashboard)/dashboard/air/spend/page.tsx (§Page 2.1)
//         app/(dashboard)/dashboard/air/routes/page.tsx (§Page 2.2)
// Spec:   docs/air_analytics_spec.md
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
  KPICardData,
  RouteDetail,
  RouteArc,
  ATPHeatmapData,
  RouteSpendItem,
  DomIntMonthlyPoint,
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

// ═══════════════════════════════════════════════════════════════════════════════
// §Page 2.2 — Route Intelligence
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Section A — Route KPIs ──────────────────────────────────────────────────

export const airRouteKPIs: KPICardData[] = [
  {
    id:       'top-route-traffic',
    label:    'Top Route by Traffic',
    value:    'DEL → BOM',
    sublabel: '1,229 trips · 10.0% of total',
  },
  {
    id:       'top-route-spend',
    label:    'Top Route by Spend',
    value:    'DEL → LHR',
    sublabel: '₹4.2 Cr total · Highest spend route',
  },
  {
    id:        'unique-routes',
    label:     'Unique Routes',
    value:     '147',
    delta:     4.3,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:  'Active in last 12 months',
  },
  {
    id:        'avg-sector-atp',
    label:     'Avg Sector ATP',
    value:     '₹39,610',
    delta:     3.0,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:  'SUM(TOT_FARE) / COUNT(INV_NO)',
  },
]

// ─── Section B — Route Arcs (bidirectional, for SVG network map) ─────────────
// trips = total both directions combined

export const airRouteArcs: RouteArc[] = [
  { id: 'del-bom', origin: 'DEL', dest: 'BOM', trips: 2450, segment: 'DOM' },
  { id: 'bom-maa', origin: 'BOM', dest: 'MAA', trips: 1807, segment: 'DOM' },
  { id: 'bom-blr', origin: 'BOM', dest: 'BLR', trips: 1335, segment: 'DOM' },
  { id: 'pnq-maa', origin: 'PNQ', dest: 'MAA', trips: 1092, segment: 'DOM' },
  { id: 'del-pnq', origin: 'DEL', dest: 'PNQ', trips: 1054, segment: 'DOM' },
  { id: 'bom-ccu', origin: 'BOM', dest: 'CCU', trips:  804, segment: 'DOM' },
  { id: 'del-ccu', origin: 'DEL', dest: 'CCU', trips:  756, segment: 'DOM' },
  { id: 'amd-bom', origin: 'AMD', dest: 'BOM', trips:  624, segment: 'DOM' },
  { id: 'bom-cok', origin: 'BOM', dest: 'COK', trips:  534, segment: 'DOM' },
  { id: 'hyd-del', origin: 'HYD', dest: 'DEL', trips:  486, segment: 'DOM' },
  { id: 'del-lhr', origin: 'DEL', dest: 'LHR', trips:  842, segment: 'INT' },
  { id: 'del-dxb', origin: 'DEL', dest: 'DXB', trips:  624, segment: 'INT' },
  { id: 'del-sin', origin: 'DEL', dest: 'SIN', trips:  578, segment: 'INT' },
  { id: 'bom-dxb', origin: 'BOM', dest: 'DXB', trips:  396, segment: 'INT' },
  { id: 'maa-sin', origin: 'MAA', dest: 'SIN', trips:  334, segment: 'INT' },
]

// ─── Section C — Route Detail Table (15 routes) ───────────────────────────────

export const airRouteDetails: RouteDetail[] = [
  { route: 'DEL → BOM', origin: 'DEL', dest: 'BOM', segment: 'DOM', trips: 1229, totalSpendCr:  8.2, avgATP:  66720, corpPct: 61, avgAdvanceDays: 4.2, topAirline: 'IndiGo'             },
  { route: 'BOM → MAA', origin: 'BOM', dest: 'MAA', segment: 'DOM', trips:  903, totalSpendCr:  4.5, avgATP:  49834, corpPct: 79, avgAdvanceDays: 5.8, topAirline: 'IndiGo'             },
  { route: 'DEL → LHR', origin: 'DEL', dest: 'LHR', segment: 'INT', trips:  421, totalSpendCr:  4.2, avgATP:  99762, corpPct: 78, avgAdvanceDays: 9.4, topAirline: 'Air India'          },
  { route: 'DEL → DXB', origin: 'DEL', dest: 'DXB', segment: 'INT', trips:  312, totalSpendCr:  3.8, avgATP: 121795, corpPct: 74, avgAdvanceDays: 7.1, topAirline: 'Emirates'           },
  { route: 'DEL → SIN', origin: 'DEL', dest: 'SIN', segment: 'INT', trips:  289, totalSpendCr:  3.4, avgATP: 117647, corpPct: 72, avgAdvanceDays: 6.8, topAirline: 'Singapore Airlines' },
  { route: 'BOM → BLR', origin: 'BOM', dest: 'BLR', segment: 'DOM', trips:  668, totalSpendCr:  3.1, avgATP:  46407, corpPct: 85, avgAdvanceDays: 6.2, topAirline: 'IndiGo'             },
  { route: 'PNQ → MAA', origin: 'PNQ', dest: 'MAA', segment: 'DOM', trips:  547, totalSpendCr:  2.8, avgATP:  51189, corpPct: 88, avgAdvanceDays: 7.3, topAirline: 'Air India'          },
  { route: 'DEL → PNQ', origin: 'DEL', dest: 'PNQ', segment: 'DOM', trips:  527, totalSpendCr:  2.4, avgATP:  45540, corpPct: 76, avgAdvanceDays: 5.1, topAirline: 'IndiGo'             },
  { route: 'BOM → DXB', origin: 'BOM', dest: 'DXB', segment: 'INT', trips:  198, totalSpendCr:  2.1, avgATP: 106061, corpPct: 68, avgAdvanceDays: 5.9, topAirline: 'Emirates'           },
  { route: 'BOM → CCU', origin: 'BOM', dest: 'CCU', segment: 'DOM', trips:  402, totalSpendCr:  1.9, avgATP:  47264, corpPct: 82, avgAdvanceDays: 6.0, topAirline: 'Air India'          },
  { route: 'MAA → SIN', origin: 'MAA', dest: 'SIN', segment: 'INT', trips:  167, totalSpendCr:  1.9, avgATP: 113772, corpPct: 71, avgAdvanceDays: 7.4, topAirline: 'Singapore Airlines' },
  { route: 'DEL → CCU', origin: 'DEL', dest: 'CCU', segment: 'DOM', trips:  378, totalSpendCr:  1.7, avgATP:  44973, corpPct: 78, avgAdvanceDays: 5.5, topAirline: 'IndiGo'             },
  { route: 'AMD → BOM', origin: 'AMD', dest: 'BOM', segment: 'DOM', trips:  312, totalSpendCr:  1.4, avgATP:  44872, corpPct: 91, avgAdvanceDays: 8.2, topAirline: 'IndiGo'             },
  { route: 'BOM → COK', origin: 'BOM', dest: 'COK', segment: 'DOM', trips:  267, totalSpendCr:  1.3, avgATP:  48689, corpPct: 86, avgAdvanceDays: 6.9, topAirline: 'Air India'          },
  { route: 'HYD → DEL', origin: 'HYD', dest: 'DEL', segment: 'DOM', trips:  243, totalSpendCr:  1.2, avgATP:  49383, corpPct: 73, avgAdvanceDays: 4.8, topAirline: 'IndiGo'             },
]

// ─── Section D — ATP Heatmap (8 origins × 8 destinations) ────────────────────
// atp: null = no direct route or same city

export const airATPHeatmap: ATPHeatmapData = {
  origins:      ['DEL', 'BOM', 'MAA', 'BLR', 'HYD', 'CCU', 'PNQ', 'DXB'],
  destinations: ['DEL', 'BOM', 'MAA', 'BLR', 'HYD', 'CCU', 'PNQ', 'DXB'],
  cells: [
    // DEL row
    { origin: 'DEL', dest: 'DEL', atp: null   },
    { origin: 'DEL', dest: 'BOM', atp:  66720 },
    { origin: 'DEL', dest: 'MAA', atp:  58400 },
    { origin: 'DEL', dest: 'BLR', atp:  52100 },
    { origin: 'DEL', dest: 'HYD', atp:  48900 },
    { origin: 'DEL', dest: 'CCU', atp:  44973 },
    { origin: 'DEL', dest: 'PNQ', atp:  45540 },
    { origin: 'DEL', dest: 'DXB', atp: 121795 },
    // BOM row
    { origin: 'BOM', dest: 'DEL', atp:  66720 },
    { origin: 'BOM', dest: 'BOM', atp: null   },
    { origin: 'BOM', dest: 'MAA', atp:  49834 },
    { origin: 'BOM', dest: 'BLR', atp:  46407 },
    { origin: 'BOM', dest: 'HYD', atp:  45600 },
    { origin: 'BOM', dest: 'CCU', atp:  47264 },
    { origin: 'BOM', dest: 'PNQ', atp:  43200 },
    { origin: 'BOM', dest: 'DXB', atp: 106061 },
    // MAA row
    { origin: 'MAA', dest: 'DEL', atp:  58400 },
    { origin: 'MAA', dest: 'BOM', atp:  49834 },
    { origin: 'MAA', dest: 'MAA', atp: null   },
    { origin: 'MAA', dest: 'BLR', atp:  32400 },
    { origin: 'MAA', dest: 'HYD', atp:  36800 },
    { origin: 'MAA', dest: 'CCU', atp:  52100 },
    { origin: 'MAA', dest: 'PNQ', atp:  47200 },
    { origin: 'MAA', dest: 'DXB', atp: null   },
    // BLR row
    { origin: 'BLR', dest: 'DEL', atp:  52100 },
    { origin: 'BLR', dest: 'BOM', atp:  46407 },
    { origin: 'BLR', dest: 'MAA', atp:  32400 },
    { origin: 'BLR', dest: 'BLR', atp: null   },
    { origin: 'BLR', dest: 'HYD', atp:  34800 },
    { origin: 'BLR', dest: 'CCU', atp:  54800 },
    { origin: 'BLR', dest: 'PNQ', atp:  41800 },
    { origin: 'BLR', dest: 'DXB', atp: null   },
    // HYD row
    { origin: 'HYD', dest: 'DEL', atp:  48900 },
    { origin: 'HYD', dest: 'BOM', atp:  45600 },
    { origin: 'HYD', dest: 'MAA', atp:  36800 },
    { origin: 'HYD', dest: 'BLR', atp:  34800 },
    { origin: 'HYD', dest: 'HYD', atp: null   },
    { origin: 'HYD', dest: 'CCU', atp:  48200 },
    { origin: 'HYD', dest: 'PNQ', atp: null   },
    { origin: 'HYD', dest: 'DXB', atp: null   },
    // CCU row
    { origin: 'CCU', dest: 'DEL', atp:  44973 },
    { origin: 'CCU', dest: 'BOM', atp:  47264 },
    { origin: 'CCU', dest: 'MAA', atp:  52100 },
    { origin: 'CCU', dest: 'BLR', atp:  54800 },
    { origin: 'CCU', dest: 'HYD', atp:  48200 },
    { origin: 'CCU', dest: 'CCU', atp: null   },
    { origin: 'CCU', dest: 'PNQ', atp: null   },
    { origin: 'CCU', dest: 'DXB', atp: null   },
    // PNQ row
    { origin: 'PNQ', dest: 'DEL', atp:  45540 },
    { origin: 'PNQ', dest: 'BOM', atp:  43200 },
    { origin: 'PNQ', dest: 'MAA', atp:  47200 },
    { origin: 'PNQ', dest: 'BLR', atp:  41800 },
    { origin: 'PNQ', dest: 'HYD', atp: null   },
    { origin: 'PNQ', dest: 'CCU', atp: null   },
    { origin: 'PNQ', dest: 'PNQ', atp: null   },
    { origin: 'PNQ', dest: 'DXB', atp: null   },
    // DXB row
    { origin: 'DXB', dest: 'DEL', atp: 121795 },
    { origin: 'DXB', dest: 'BOM', atp: 106061 },
    { origin: 'DXB', dest: 'MAA', atp: null   },
    { origin: 'DXB', dest: 'BLR', atp: null   },
    { origin: 'DXB', dest: 'HYD', atp: null   },
    { origin: 'DXB', dest: 'CCU', atp: null   },
    { origin: 'DXB', dest: 'PNQ', atp: null   },
    { origin: 'DXB', dest: 'DXB', atp: null   },
  ],
}

// ─── Section E — Top Routes by Spend ─────────────────────────────────────────

export const airTopRoutesBySpend: RouteSpendItem[] = [
  { route: 'DEL → BOM', spend: 8.2, pct: 9.7 },
  { route: 'BOM → MAA', spend: 4.5, pct: 5.3 },
  { route: 'DEL → LHR', spend: 4.2, pct: 5.0 },
  { route: 'DEL → DXB', spend: 3.8, pct: 4.5 },
  { route: 'DEL → SIN', spend: 3.4, pct: 4.0 },
  { route: 'BOM → BLR', spend: 3.1, pct: 3.7 },
  { route: 'PNQ → MAA', spend: 2.8, pct: 3.3 },
  { route: 'DEL → PNQ', spend: 2.4, pct: 2.9 },
  { route: 'BOM → DXB', spend: 2.1, pct: 2.5 },
  { route: 'MAA → SIN', spend: 1.9, pct: 2.3 },
]

// ─── Section E — DOM vs INT Monthly Trip Count ────────────────────────────────

export const airDomIntMonthly: DomIntMonthlyPoint[] = [
  { month: "Jan '23", domestic:  710, international:  620 },
  { month: "Feb '23", domestic:  690, international:  600 },
  { month: "Mar '23", domestic:  850, international:  740 },
  { month: "Apr '23", domestic:  760, international:  660 },
  { month: "May '23", domestic:  700, international:  610 },
  { month: "Jun '23", domestic:  740, international:  645 },
  { month: "Jul '23", domestic:  790, international:  690 },
  { month: "Aug '23", domestic:  775, international:  675 },
  { month: "Sep '23", domestic:  840, international:  730 },
  { month: "Oct '23", domestic:  900, international:  790 },
  { month: "Nov '23", domestic:  860, international:  750 },
  { month: "Dec '23", domestic:  986, international:  869 },
]
