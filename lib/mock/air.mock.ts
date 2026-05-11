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
  // Page 2.3 — Traveller Intelligence
  TravellerRow,
  ParetoPoint,
  FrequencyBucket,
  ComplianceBubble,
  NonCompliantTraveller,
  APBucket,
  // Page 2.4 — Airline & Supplier
  AirlineVolumeItem,
  AirlineSpendItem,
  AirlineDetailRow,
  AirlineCorpRetailItem,
  FscLccSpendPoint,
  FscLccRoutePoint,
  Co2ByBuItem,
  Co2MonthlyPoint,
  PreferredUtilPoint,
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

// ═══════════════════════════════════════════════════════════════════════════════
// §Page 2.3 — Traveller Intelligence
// Real data context (Demo_Data.xlsx):
//   Unique travellers: ~1,840  |  Top: Saikat Sen (159 trips)
//   Policy AP threshold: 7 days  |  Avg AP days: 7.9
// ═══════════════════════════════════════════════════════════════════════════════

export const TRAVELLER_POLICY_THRESHOLD_DAYS = 7

// ─── Section A — KPI Row (4 cards) ───────────────────────────────────────────

export const airTravellerKPIs: KPICardData[] = [
  {
    id:       'unique-travellers',
    label:    'Unique Travellers',
    value:    '1,840',
    sublabel: 'COUNT DISTINCT(PAX_NAME)',
  },
  {
    id:        'avg-trips-per-traveller',
    label:     'Avg Trips / Traveller',
    value:     '9.8',
    delta:     +1.2,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:  '18,024 trips ÷ 1,840 travellers',
  },
  {
    id:       'top-spender',
    label:    'Top Spender',
    value:    'Saikat Sen',
    sublabel: '₹8.4L total · 159 trips',
  },
  {
    id:       'most-frequent-flyer',
    label:    'Most Frequent Flyer',
    value:    'Saikat Sen',
    sublabel: '159 trips · 87% corp fare',
  },
]

// ─── Section B — Top Travellers Table (top 20 of ~1,840) ─────────────────────

export const airTopTravellers: TravellerRow[] = [
  { rank:  1, name: 'Saikat Sen',           bu: 'ABC Services Ltd',  buFunction: 'Operations',    totalTrips: 159, totalSpendCr: 0.84, avgATP:  52830, domTrips: 138, intTrips:  21, compliancePct: 87, avgAdvanceDays:  5.2, corpFarePct: 87 },
  { rank:  2, name: 'Priya Nair',           bu: 'Global Tech Pvt',   buFunction: 'Sales',         totalTrips: 132, totalSpendCr: 0.71, avgATP:  53788, domTrips: 102, intTrips:  30, compliancePct: 92, avgAdvanceDays:  8.1, corpFarePct: 92 },
  { rank:  3, name: 'Arjun Mehta',          bu: 'Mfg Division',      buFunction: 'Procurement',   totalTrips: 118, totalSpendCr: 0.68, avgATP:  57627, domTrips:  90, intTrips:  28, compliancePct: 76, avgAdvanceDays:  3.8, corpFarePct: 76 },
  { rank:  4, name: 'Deepa Krishnan',       bu: 'Sales North',       buFunction: 'Sales',         totalTrips: 107, totalSpendCr: 0.62, avgATP:  57944, domTrips:  88, intTrips:  19, compliancePct: 81, avgAdvanceDays:  6.4, corpFarePct: 81 },
  { rank:  5, name: 'Rahul Sharma',         bu: 'ABC Services Ltd',  buFunction: 'Finance',       totalTrips:  98, totalSpendCr: 0.58, avgATP:  59183, domTrips:  75, intTrips:  23, compliancePct: 69, avgAdvanceDays:  2.9, corpFarePct: 69 },
  { rank:  6, name: 'Meera Pillai',         bu: 'R&D',               buFunction: 'Research',      totalTrips:  94, totalSpendCr: 0.56, avgATP:  59574, domTrips:  61, intTrips:  33, compliancePct: 94, avgAdvanceDays: 11.2, corpFarePct: 94 },
  { rank:  7, name: 'Vivek Rao',            bu: 'Finance & Ops',     buFunction: 'Operations',    totalTrips:  89, totalSpendCr: 0.52, avgATP:  58426, domTrips:  72, intTrips:  17, compliancePct: 78, avgAdvanceDays:  5.6, corpFarePct: 78 },
  { rank:  8, name: 'Anjali Singh',         bu: 'Global Tech Pvt',   buFunction: 'Engineering',   totalTrips:  86, totalSpendCr: 0.51, avgATP:  59302, domTrips:  64, intTrips:  22, compliancePct: 83, avgAdvanceDays:  7.3, corpFarePct: 83 },
  { rank:  9, name: 'Karthik Subramanian',  bu: 'Sales South',       buFunction: 'Sales',         totalTrips:  82, totalSpendCr: 0.48, avgATP:  58537, domTrips:  69, intTrips:  13, compliancePct: 62, avgAdvanceDays:  1.8, corpFarePct: 62 },
  { rank: 10, name: 'Sunita Patel',         bu: 'Mfg Division',      buFunction: 'Quality',       totalTrips:  79, totalSpendCr: 0.46, avgATP:  58228, domTrips:  62, intTrips:  17, compliancePct: 89, avgAdvanceDays:  9.4, corpFarePct: 89 },
  { rank: 11, name: 'Rohit Joshi',          bu: 'HR & Admin',        buFunction: 'HR',            totalTrips:  74, totalSpendCr: 0.43, avgATP:  58108, domTrips:  66, intTrips:   8, compliancePct: 72, avgAdvanceDays:  4.1, corpFarePct: 72 },
  { rank: 12, name: 'Lakshmi Iyer',         bu: 'ABC Services Ltd',  buFunction: 'Legal',         totalTrips:  71, totalSpendCr: 0.41, avgATP:  57746, domTrips:  54, intTrips:  17, compliancePct: 95, avgAdvanceDays: 12.6, corpFarePct: 95 },
  { rank: 13, name: 'Nitin Agarwal',        bu: 'Global Tech Pvt',   buFunction: 'Product',       totalTrips:  68, totalSpendCr: 0.39, avgATP:  57353, domTrips:  52, intTrips:  16, compliancePct: 57, avgAdvanceDays:  1.2, corpFarePct: 57 },
  { rank: 14, name: 'Smita Bhatt',          bu: 'R&D',               buFunction: 'Research',      totalTrips:  65, totalSpendCr: 0.38, avgATP:  58462, domTrips:  48, intTrips:  17, compliancePct: 91, avgAdvanceDays: 10.1, corpFarePct: 91 },
  { rank: 15, name: 'Aditya Kumar',         bu: 'Sales North',       buFunction: 'Sales',         totalTrips:  62, totalSpendCr: 0.36, avgATP:  58065, domTrips:  53, intTrips:   9, compliancePct: 65, avgAdvanceDays:  2.4, corpFarePct: 65 },
  { rank: 16, name: 'Pooja Desai',          bu: 'Finance & Ops',     buFunction: 'Finance',       totalTrips:  59, totalSpendCr: 0.34, avgATP:  57627, domTrips:  47, intTrips:  12, compliancePct: 86, avgAdvanceDays:  8.9, corpFarePct: 86 },
  { rank: 17, name: 'Suresh Reddy',         bu: 'Mfg Division',      buFunction: 'Manufacturing', totalTrips:  56, totalSpendCr: 0.32, avgATP:  57143, domTrips:  46, intTrips:  10, compliancePct: 79, avgAdvanceDays:  6.2, corpFarePct: 79 },
  { rank: 18, name: 'Kavita Menon',         bu: 'ABC Services Ltd',  buFunction: 'Marketing',     totalTrips:  54, totalSpendCr: 0.31, avgATP:  57407, domTrips:  42, intTrips:  12, compliancePct: 88, avgAdvanceDays:  9.8, corpFarePct: 88 },
  { rank: 19, name: 'Rajesh Gupta',         bu: 'Sales South',       buFunction: 'Sales',         totalTrips:  51, totalSpendCr: 0.29, avgATP:  56863, domTrips:  44, intTrips:   7, compliancePct: 53, avgAdvanceDays:  0.8, corpFarePct: 53 },
  { rank: 20, name: 'Divya Nambiar',        bu: 'Global Tech Pvt',   buFunction: 'Design',        totalTrips:  49, totalSpendCr: 0.28, avgATP:  57143, domTrips:  39, intTrips:  10, compliancePct: 84, avgAdvanceDays:  7.6, corpFarePct: 84 },
]

// ─── Section C Left — Pareto: spend concentration (top 20 travellers) ─────────

export const airTravellerPareto: ParetoPoint[] = [
  { name: 'Saikat S.',   spend: 0.84, cumulativePct:  5.9 },
  { name: 'Priya N.',    spend: 0.71, cumulativePct: 10.9 },
  { name: 'Arjun M.',    spend: 0.68, cumulativePct: 15.7 },
  { name: 'Deepa K.',    spend: 0.62, cumulativePct: 20.1 },
  { name: 'Rahul S.',    spend: 0.58, cumulativePct: 24.2 },
  { name: 'Meera P.',    spend: 0.56, cumulativePct: 28.1 },
  { name: 'Vivek R.',    spend: 0.52, cumulativePct: 31.8 },
  { name: 'Anjali S.',   spend: 0.51, cumulativePct: 35.4 },
  { name: 'Karthik S.',  spend: 0.48, cumulativePct: 38.8 },
  { name: 'Sunita P.',   spend: 0.46, cumulativePct: 42.0 },
  { name: 'Rohit J.',    spend: 0.43, cumulativePct: 45.0 },
  { name: 'Lakshmi I.',  spend: 0.41, cumulativePct: 47.9 },
  { name: 'Nitin A.',    spend: 0.39, cumulativePct: 50.6 },
  { name: 'Smita B.',    spend: 0.38, cumulativePct: 53.3 },
  { name: 'Aditya K.',   spend: 0.36, cumulativePct: 55.8 },
  { name: 'Pooja D.',    spend: 0.34, cumulativePct: 58.2 },
  { name: 'Suresh R.',   spend: 0.32, cumulativePct: 60.5 },
  { name: 'Kavita M.',   spend: 0.31, cumulativePct: 62.7 },
  { name: 'Rajesh G.',   spend: 0.29, cumulativePct: 64.7 },
  { name: 'Divya N.',    spend: 0.28, cumulativePct: 66.7 },
]

// ─── Section C Right — Trip frequency histogram ───────────────────────────────

export const airFrequencyBuckets: FrequencyBucket[] = [
  { bucket: '1 trip',  count: 620 },
  { bucket: '2–5',     count: 548 },
  { bucket: '6–10',    count: 312 },
  { bucket: '11–20',   count: 184 },
  { bucket: '21–50',   count:  96 },
  { bucket: '51–100',  count:  62 },
  { bucket: '101+',    count:  18 },
]

// ─── Section D — Compliance Scatter ──────────────────────────────────────────
// X: avgAdvanceDays  Y: totalSpendCr  Size: trips  Color: corpFarePct

export const airComplianceBubbles: ComplianceBubble[] = [
  { name: 'Saikat Sen',          avgAdvanceDays:  5.2, totalSpendCr: 0.84, trips: 159, corpFarePct: 87, bu: 'ABC Services' },
  { name: 'Priya Nair',          avgAdvanceDays:  8.1, totalSpendCr: 0.71, trips: 132, corpFarePct: 92, bu: 'Global Tech'  },
  { name: 'Arjun Mehta',         avgAdvanceDays:  3.8, totalSpendCr: 0.68, trips: 118, corpFarePct: 76, bu: 'Mfg Division' },
  { name: 'Deepa Krishnan',      avgAdvanceDays:  6.4, totalSpendCr: 0.62, trips: 107, corpFarePct: 81, bu: 'Sales North'  },
  { name: 'Rahul Sharma',        avgAdvanceDays:  2.9, totalSpendCr: 0.58, trips:  98, corpFarePct: 69, bu: 'ABC Services' },
  { name: 'Meera Pillai',        avgAdvanceDays: 11.2, totalSpendCr: 0.56, trips:  94, corpFarePct: 94, bu: 'R&D'          },
  { name: 'Vivek Rao',           avgAdvanceDays:  5.6, totalSpendCr: 0.52, trips:  89, corpFarePct: 78, bu: 'Finance'      },
  { name: 'Anjali Singh',        avgAdvanceDays:  7.3, totalSpendCr: 0.51, trips:  86, corpFarePct: 83, bu: 'Global Tech'  },
  { name: 'Karthik Subramanian', avgAdvanceDays:  1.8, totalSpendCr: 0.48, trips:  82, corpFarePct: 62, bu: 'Sales South'  },
  { name: 'Sunita Patel',        avgAdvanceDays:  9.4, totalSpendCr: 0.46, trips:  79, corpFarePct: 89, bu: 'Mfg Division' },
  { name: 'Rohit Joshi',         avgAdvanceDays:  4.1, totalSpendCr: 0.43, trips:  74, corpFarePct: 72, bu: 'HR & Admin'   },
  { name: 'Nitin Agarwal',       avgAdvanceDays:  1.2, totalSpendCr: 0.39, trips:  68, corpFarePct: 57, bu: 'Global Tech'  },
  { name: 'Smita Bhatt',         avgAdvanceDays: 10.1, totalSpendCr: 0.38, trips:  65, corpFarePct: 91, bu: 'R&D'          },
  { name: 'Aditya Kumar',        avgAdvanceDays:  2.4, totalSpendCr: 0.36, trips:  62, corpFarePct: 65, bu: 'Sales North'  },
  { name: 'Rajesh Gupta',        avgAdvanceDays:  0.8, totalSpendCr: 0.29, trips:  51, corpFarePct: 53, bu: 'Sales South'  },
  { name: 'Lakshmi Iyer',        avgAdvanceDays: 12.6, totalSpendCr: 0.41, trips:  71, corpFarePct: 95, bu: 'ABC Services' },
  { name: 'Pooja Desai',         avgAdvanceDays:  8.9, totalSpendCr: 0.34, trips:  59, corpFarePct: 86, bu: 'Finance'      },
  { name: 'Suresh Reddy',        avgAdvanceDays:  6.2, totalSpendCr: 0.32, trips:  56, corpFarePct: 79, bu: 'Mfg Division' },
  { name: 'Kavita Menon',        avgAdvanceDays:  9.8, totalSpendCr: 0.31, trips:  54, corpFarePct: 88, bu: 'ABC Services' },
  { name: 'Divya Nambiar',       avgAdvanceDays:  7.6, totalSpendCr: 0.28, trips:  49, corpFarePct: 84, bu: 'Global Tech'  },
]

// ─── Section E Left — Non-Compliant Travellers ───────────────────────────────

export const airNonCompliant: NonCompliantTraveller[] = [
  { name: 'Rajesh Gupta',        bu: 'Sales South',  nonCompliantTrips: 46, avgAdvanceDays: 0.8, costPremiumCr: 0.12 },
  { name: 'Nitin Agarwal',       bu: 'Global Tech',  nonCompliantTrips: 42, avgAdvanceDays: 1.2, costPremiumCr: 0.10 },
  { name: 'Karthik Subramanian', bu: 'Sales South',  nonCompliantTrips: 38, avgAdvanceDays: 1.8, costPremiumCr: 0.09 },
  { name: 'Rahul Sharma',        bu: 'ABC Services', nonCompliantTrips: 34, avgAdvanceDays: 2.9, costPremiumCr: 0.08 },
  { name: 'Aditya Kumar',        bu: 'Sales North',  nonCompliantTrips: 31, avgAdvanceDays: 2.4, costPremiumCr: 0.07 },
  { name: 'Arjun Mehta',         bu: 'Mfg Division', nonCompliantTrips: 28, avgAdvanceDays: 3.8, costPremiumCr: 0.06 },
  { name: 'Rohit Joshi',         bu: 'HR & Admin',   nonCompliantTrips: 24, avgAdvanceDays: 4.1, costPremiumCr: 0.05 },
  { name: 'Saikat Sen',          bu: 'ABC Services', nonCompliantTrips: 20, avgAdvanceDays: 5.2, costPremiumCr: 0.04 },
]

// ─── Section E Right — AP Distribution Histogram ─────────────────────────────

export const airAPBuckets: APBucket[] = [
  { bucket: 'Same-day',  count: 1842, isPolicy: false },
  { bucket: '1–3 days',  count: 3614, isPolicy: false },
  { bucket: '4–7 days',  count: 4280, isPolicy: false },
  { bucket: '8–14 days', count: 4912, isPolicy: true  },
  { bucket: '15–21',     count: 2840, isPolicy: true  },
  { bucket: '22–30',     count: 1960, isPolicy: true  },
  { bucket: '30+ days',  count: 1813, isPolicy: true  },
]

// ═══════════════════════════════════════════════════════════════════════════════
// §Page 2.4 — Airline & Supplier
// Real data: IndiGo 5,593 | Air Vistara 4,104 | SpiceJet 2,260 | Air India 1,401
//            Go First 1,012 | Singapore 525 | Emirates 466 | British Airways 443
//            Corp fare: 82% | FSC: 51% | LCC: 49%
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Section A — KPI Row (5 cards) ───────────────────────────────────────────

export const airSupplierKPIs: KPICardData[] = [
  {
    id:         'preferred-utilisation',
    label:      'Preferred Utilisation',
    value:      '82%',
    delta:      -3,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:   'Target: 85% corp fare',
  },
  {
    id:       'non-preferred-spend',
    label:    'Non-Preferred Spend',
    value:    '₹15.2Cr',
    sublabel: 'Retail fare · 18% of total',
  },
  {
    id:       'top-airline',
    label:    'Top Airline',
    value:    'IndiGo',
    sublabel: '5,593 tickets · 31% of volume',
  },
  {
    id:        'fsc-share',
    label:     'FSC Share',
    value:     '51%',
    delta:     +2,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:  '8,510 tickets',
  },
  {
    id:        'lcc-share',
    label:     'LCC Share',
    value:     '49%',
    delta:     -2,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:  '8,209 tickets',
  },
]

// ─── Section B — Preferred utilisation monthly trend ─────────────────────────

export const airPreferredUtilPct = 82

export const airPreferredUtilTrend: PreferredUtilPoint[] = [
  { month: "Jan '23", corpPct: 79 },
  { month: "Feb '23", corpPct: 80 },
  { month: "Mar '23", corpPct: 78 },
  { month: "Apr '23", corpPct: 81 },
  { month: "May '23", corpPct: 83 },
  { month: "Jun '23", corpPct: 82 },
  { month: "Jul '23", corpPct: 80 },
  { month: "Aug '23", corpPct: 84 },
  { month: "Sep '23", corpPct: 82 },
  { month: "Oct '23", corpPct: 83 },
  { month: "Nov '23", corpPct: 85 },
  { month: "Dec '23", corpPct: 82 },
]

// ─── Section C — Airline by Volume ───────────────────────────────────────────

export const airAirlineByVolume: AirlineVolumeItem[] = [
  { name: 'IndiGo',          tickets: 5593, preferred: true  },
  { name: 'Air Vistara',     tickets: 4104, preferred: true  },
  { name: 'SpiceJet',        tickets: 2260, preferred: true  },
  { name: 'Air India',       tickets: 1401, preferred: true  },
  { name: 'Go First',        tickets: 1012, preferred: false },
  { name: 'Singapore',       tickets:  525, preferred: true  },
  { name: 'Emirates',        tickets:  466, preferred: false },
  { name: 'British Airways', tickets:  443, preferred: true  },
]

// ─── Section C — Airline by Spend ────────────────────────────────────────────

export const airAirlineBySpend: AirlineSpendItem[] = [
  { name: 'Air Vistara',     spend: 24.8, pct: 29.5 },
  { name: 'Air India',       spend: 18.6, pct: 22.1 },
  { name: 'British Airways', spend: 12.4, pct: 14.7 },
  { name: 'Singapore',       spend:  9.8, pct: 11.6 },
  { name: 'IndiGo',          spend:  9.2, pct: 10.9 },
  { name: 'Emirates',        spend:  5.8, pct:  6.9 },
  { name: 'SpiceJet',        spend:  3.1, pct:  3.7 },
  { name: 'Go First',        spend:  0.5, pct:  0.6 },
]

// ─── Section D — Airline Detail Table ────────────────────────────────────────

export const airAirlineDetail: AirlineDetailRow[] = [
  { name: 'IndiGo',          type: 'LCC', alliance: 'None',         preferred: true,  tickets: 5593, totalSpendCr:  9.2, walletSharePct: 10.9, avgATP: 16448, corpFarePct: 91, avgAdvanceDays:  8.2, refundRatePct:  6.1 },
  { name: 'Air Vistara',     type: 'FSC', alliance: 'Star Alliance', preferred: true,  tickets: 4104, totalSpendCr: 24.8, walletSharePct: 29.5, avgATP: 60428, corpFarePct: 88, avgAdvanceDays:  9.4, refundRatePct:  4.8 },
  { name: 'SpiceJet',        type: 'LCC', alliance: 'None',         preferred: true,  tickets: 2260, totalSpendCr:  3.1, walletSharePct:  3.7, avgATP: 13717, corpFarePct: 74, avgAdvanceDays:  6.1, refundRatePct: 11.2 },
  { name: 'Air India',       type: 'FSC', alliance: 'Star Alliance', preferred: true,  tickets: 1401, totalSpendCr: 18.6, walletSharePct: 22.1, avgATP: 132762, corpFarePct: 86, avgAdvanceDays: 10.2, refundRatePct:  5.4 },
  { name: 'Go First',        type: 'LCC', alliance: 'None',         preferred: false, tickets: 1012, totalSpendCr:  0.5, walletSharePct:  0.6, avgATP:  4941, corpFarePct: 42, avgAdvanceDays:  3.8, refundRatePct: 22.6 },
  { name: 'Singapore',       type: 'FSC', alliance: 'Star Alliance', preferred: true,  tickets:  525, totalSpendCr:  9.8, walletSharePct: 11.6, avgATP: 186667, corpFarePct: 94, avgAdvanceDays: 14.8, refundRatePct:  2.9 },
  { name: 'Emirates',        type: 'FSC', alliance: 'None',         preferred: false, tickets:  466, totalSpendCr:  5.8, walletSharePct:  6.9, avgATP: 124464, corpFarePct: 58, avgAdvanceDays:  7.2, refundRatePct:  8.4 },
  { name: 'British Airways', type: 'FSC', alliance: 'oneworld',     preferred: true,  tickets:  443, totalSpendCr: 12.4, walletSharePct: 14.7, avgATP: 279909, corpFarePct: 91, avgAdvanceDays: 16.1, refundRatePct:  3.2 },
]

// ─── Section E — Corp vs Retail by Airline ────────────────────────────────────

export const airAirlineCorpRetail: AirlineCorpRetailItem[] = [
  { name: 'Air Vistara',     corp: 21.8, retail: 3.0 },
  { name: 'Air India',       corp: 16.0, retail: 2.6 },
  { name: 'British Airways', corp: 11.3, retail: 1.1 },
  { name: 'Singapore',       corp:  9.2, retail: 0.6 },
  { name: 'IndiGo',          corp:  8.4, retail: 0.8 },
  { name: 'Emirates',        corp:  3.4, retail: 2.4 },
  { name: 'SpiceJet',        corp:  2.3, retail: 0.8 },
  { name: 'Go First',        corp:  0.2, retail: 0.3 },
]

// ─── Section F — FSC vs LCC spend over time ──────────────────────────────────

export const airFscLccSpend: FscLccSpendPoint[] = [
  { month: "Jan '23", fsc: 3.2, lcc: 1.8 },
  { month: "Feb '23", fsc: 3.0, lcc: 1.7 },
  { month: "Mar '23", fsc: 3.6, lcc: 2.1 },
  { month: "Apr '23", fsc: 3.4, lcc: 2.0 },
  { month: "May '23", fsc: 3.1, lcc: 1.9 },
  { month: "Jun '23", fsc: 2.8, lcc: 1.6 },
  { month: "Jul '23", fsc: 3.0, lcc: 1.8 },
  { month: "Aug '23", fsc: 2.9, lcc: 1.7 },
  { month: "Sep '23", fsc: 3.3, lcc: 1.9 },
  { month: "Oct '23", fsc: 3.6, lcc: 2.2 },
  { month: "Nov '23", fsc: 3.4, lcc: 2.1 },
  { month: "Dec '23", fsc: 3.9, lcc: 2.4 },
]

// ─── Section F Right — FSC vs LCC by Route ───────────────────────────────────

export const airFscLccByRoute: FscLccRoutePoint[] = [
  { route: 'DEL–BOM', fsc: 2.8, lcc: 5.6 },
  { route: 'BOM–MAA', fsc: 3.4, lcc: 4.2 },
  { route: 'BOM–BLR', fsc: 2.6, lcc: 3.8 },
  { route: 'DEL–PNQ', fsc: 1.8, lcc: 3.2 },
  { route: 'PNQ–MAA', fsc: 1.6, lcc: 2.8 },
  { route: 'DEL–SIN', fsc: 4.2, lcc: 0.4 },
  { route: 'BOM–DXB', fsc: 3.8, lcc: 0.2 },
  { route: 'DEL–LHR', fsc: 5.6, lcc: 0.0 },
  { route: 'BOM–LHR', fsc: 4.4, lcc: 0.0 },
  { route: 'DEL–DXB', fsc: 2.8, lcc: 0.6 },
]

// ─── Section G — CO₂ Emissions ───────────────────────────────────────────────

export const airTotalCo2Kg = 18_240_000   // 18,240 tonnes · 85% data coverage

export const airCo2ByBu: Co2ByBuItem[] = [
  { name: 'ABC Services Ltd', co2Kg: 4_820_000 },
  { name: 'Global Tech Pvt',  co2Kg: 3_640_000 },
  { name: 'Mfg Division',     co2Kg: 2_980_000 },
  { name: 'Sales North',      co2Kg: 2_410_000 },
  { name: 'Sales South',      co2Kg: 1_980_000 },
  { name: 'Finance & Ops',    co2Kg: 1_240_000 },
  { name: 'R&D',              co2Kg:   820_000 },
  { name: 'HR & Admin',       co2Kg:   350_000 },
]

export const airCo2Monthly: Co2MonthlyPoint[] = [
  { month: "Jan '23", co2Kg: 1_380_000 },
  { month: "Feb '23", co2Kg: 1_240_000 },
  { month: "Mar '23", co2Kg: 1_560_000 },
  { month: "Apr '23", co2Kg: 1_490_000 },
  { month: "May '23", co2Kg: 1_410_000 },
  { month: "Jun '23", co2Kg: 1_280_000 },
  { month: "Jul '23", co2Kg: 1_340_000 },
  { month: "Aug '23", co2Kg: 1_310_000 },
  { month: "Sep '23", co2Kg: 1_520_000 },
  { month: "Oct '23", co2Kg: 1_680_000 },
  { month: "Nov '23", co2Kg: 1_600_000 },
  { month: "Dec '23", co2Kg: 1_780_000 },
]
