// lib/mock/finance.mock.ts
// Finance & Refunds mock data — Pages 4.1 / 4.2 / 4.3
// Based on Demo_Data.xlsx: Air 21,261 rows | Hotel 7,433 rows
// PHASE 1: mock · PHASE 2: swap to financeApi.get*()

import { CHART_COLORS } from '@/lib/utils/constants'
import type {
  FinanceKPI,
  SpendTrendPoint,
  SpendSankeyData,
  DomIntMonthPoint,
  BUFunctionItem,
  ReissueMonthPoint,
  ReissueBURow,
  SpendSummaryData,
  RefundKPI,
  RefundMonthPoint,
  RefundByAirlineRow,
  RefundBySegmentPoint,
  RefundByBURow,
  TopCancellerRow,
  CreditNoteRow,
  RefundsCancellationsData,
  WaterfallItem,
  CostCentreKPI,
  CostCentreRow,
  CostCentreTrendPoint,
  ProjectRow,
  ManagerRow,
  CostCentreData,
} from '@/types/finance'

// ─── Page 4.1 — KPI Row (6 cards) ────────────────────────────────────────────
// Air ORIGINAL: ₹40.34L · Air REISSUE: ₹0.95L · Hotel: ₹35.47L

export const financeKPIs: FinanceKPI[] = [
  {
    id:         'gross-air',
    label:      'Gross Air Spend',
    value:      '₹40.34L',
    raw:        4034000,
    delta:      +6.2,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:   'INV_TYPE = ORIGINAL (17,429 tickets)',
  },
  {
    id:         'reissue-fees',
    label:      'Reissue / Change Fees',
    value:      '₹0.95L',
    raw:        95000,
    delta:      -3.1,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:   '811 reissued tickets',
  },
  {
    id:         'gross-hotel',
    label:      'Gross Hotel Spend',
    value:      '₹35.47L',
    raw:        3547000,
    delta:      +4.8,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:   '7,433 hotel records · total_cost_inr',
  },
  {
    id:         'total-travel',
    label:      'Total Travel Spend',
    value:      '₹76.76L',
    raw:        7676000,
    delta:      +5.6,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:   'Air (ORIG + REISSUE) + Hotel',
  },
  {
    id:         'net-spend',
    label:      'Net Spend (After Refunds)',
    value:      '₹71.71L',
    raw:        7171000,
    delta:      +4.9,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:   'Total − ₹5.05L refunds recovered',
  },
  {
    id:         'refund-recovered',
    label:      'Refund Recovered',
    value:      '₹5.05L',
    raw:        505000,
    delta:      +12.3,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:   'INV_TYPE = REFUND (3,021 transactions)',
  },
]

// ─── Section B — Monthly Spend Trend (Jan–Dec 2023) ──────────────────────────
// All values in Lakhs (₹L). Refund shown as positive (deducted in chart).

export const spendTrend: SpendTrendPoint[] = [
  { month: "Jan '23", airOriginal: 3.10, airReissue: 0.06, hotel: 2.68, refund: 0.38 },
  { month: "Feb '23", airOriginal: 2.90, airReissue: 0.07, hotel: 2.52, refund: 0.35 },
  { month: "Mar '23", airOriginal: 3.75, airReissue: 0.09, hotel: 3.20, refund: 0.44 },
  { month: "Apr '23", airOriginal: 3.20, airReissue: 0.07, hotel: 2.82, refund: 0.39 },
  { month: "May '23", airOriginal: 2.85, airReissue: 0.06, hotel: 2.60, refund: 0.36 },
  { month: "Jun '23", airOriginal: 3.10, airReissue: 0.08, hotel: 2.74, refund: 0.40 },
  { month: "Jul '23", airOriginal: 3.42, airReissue: 0.09, hotel: 3.05, refund: 0.42 },
  { month: "Aug '23", airOriginal: 3.35, airReissue: 0.08, hotel: 2.96, refund: 0.41 },
  { month: "Sep '23", airOriginal: 3.62, airReissue: 0.10, hotel: 3.18, refund: 0.46 },
  { month: "Oct '23", airOriginal: 4.00, airReissue: 0.11, hotel: 3.50, refund: 0.51 },
  { month: "Nov '23", airOriginal: 3.78, airReissue: 0.08, hotel: 3.30, refund: 0.48 },
  { month: "Dec '23", airOriginal: 4.27, airReissue: 0.06, hotel: 3.92, refund: 0.55 },
]

// ─── Section C — Spend Flow Sankey ───────────────────────────────────────────
// Total → Air/Hotel → BU → DOM/INT (all values in Lakhs)

export const spendSankey: SpendSankeyData = {
  nodes: [
    { id: 'total',      label: 'Total Spend ₹76.76L',  color: CHART_COLORS.tertiary   },
    { id: 'air',        label: 'Air ₹41.29L',          color: CHART_COLORS.primary    },
    { id: 'hotel',      label: 'Hotel ₹35.47L',        color: CHART_COLORS.secondary  },
    { id: 'bu-svc',     label: 'ABC Services',         color: CHART_COLORS.primary    },
    { id: 'bu-tfm',     label: 'ABC Transformation',   color: CHART_COLORS.primary    },
    { id: 'bu-mkt',     label: 'ABC Marketing',        color: CHART_COLORS.primary    },
    { id: 'bu-pay',     label: 'ABC Payment',          color: CHART_COLORS.primary    },
    { id: 'bu-intl',    label: 'ABC International',    color: CHART_COLORS.primary    },
    { id: 'dom',        label: 'Domestic',             color: CHART_COLORS.quaternary },
    { id: 'intl',       label: 'International',        color: CHART_COLORS.tertiary   },
  ],
  links: [
    // Total → Air / Hotel
    { source: 'total',   target: 'air',     value: 41.29 },
    { source: 'total',   target: 'hotel',   value: 35.47 },
    // Air → BU
    { source: 'air',     target: 'bu-svc',  value: 22.15 },
    { source: 'air',     target: 'bu-tfm',  value: 9.44  },
    { source: 'air',     target: 'bu-mkt',  value: 4.20  },
    { source: 'air',     target: 'bu-pay',  value: 3.52  },
    { source: 'air',     target: 'bu-intl', value: 1.98  },
    // Hotel → BU
    { source: 'hotel',   target: 'bu-svc',  value: 18.80 },
    { source: 'hotel',   target: 'bu-tfm',  value: 8.10  },
    { source: 'hotel',   target: 'bu-mkt',  value: 4.62  },
    { source: 'hotel',   target: 'bu-pay',  value: 2.95  },
    { source: 'hotel',   target: 'bu-intl', value: 1.00  },
    // BU → DOM / INT
    { source: 'bu-svc',  target: 'dom',     value: 31.20 },
    { source: 'bu-svc',  target: 'intl',    value: 9.75  },
    { source: 'bu-tfm',  target: 'dom',     value: 13.40 },
    { source: 'bu-tfm',  target: 'intl',    value: 4.14  },
    { source: 'bu-mkt',  target: 'dom',     value: 7.10  },
    { source: 'bu-mkt',  target: 'intl',    value: 1.72  },
    { source: 'bu-pay',  target: 'dom',     value: 5.20  },
    { source: 'bu-pay',  target: 'intl',    value: 1.27  },
    { source: 'bu-intl', target: 'dom',     value: 1.20  },
    { source: 'bu-intl', target: 'intl',    value: 1.78  },
  ],
}

// ─── Section D — DOM vs INT + BU Function ─────────────────────────────────────

export const domIntMonthly: DomIntMonthPoint[] = [
  { month: "Jan '23", dom: 4.82, intl: 0.96 },
  { month: "Feb '23", dom: 4.48, intl: 0.94 },
  { month: "Mar '23", dom: 5.62, intl: 1.33 },
  { month: "Apr '23", dom: 4.90, intl: 1.14 },
  { month: "May '23", dom: 4.48, intl: 0.97 },
  { month: "Jun '23", dom: 4.74, intl: 1.10 },
  { month: "Jul '23", dom: 5.22, intl: 1.25 },
  { month: "Aug '23", dom: 5.08, intl: 1.23 },
  { month: "Sep '23", dom: 5.52, intl: 1.28 },
  { month: "Oct '23", dom: 6.16, intl: 1.34 },
  { month: "Nov '23", dom: 5.84, intl: 1.24 },
  { month: "Dec '23", dom: 6.52, intl: 1.67 },
]

export const domIntSummary = {
  domAir:   32.87,  // Lakhs
  intAir:    8.42,
  domHotel: 28.52,
  intHotel:  6.95,
}

export const byBUFunction: BUFunctionItem[] = [
  { name: 'IT & Technology',  spend: 21.40 },
  { name: 'Sales & BD',       spend: 18.90 },
  { name: 'Operations',       spend: 14.20 },
  { name: 'Finance & Accts',  spend: 10.50 },
  { name: 'HR & Admin',       spend:  7.30 },
  { name: 'Legal & Compliance', spend: 4.46 },
]

// ─── Section E — Reissue / Change Fee Analysis ────────────────────────────────

export const reissueMonthly: ReissueMonthPoint[] = [
  { month: "Jan '23", count: 58,  valueLakhs: 0.068 },
  { month: "Feb '23", count: 52,  valueLakhs: 0.061 },
  { month: "Mar '23", count: 78,  valueLakhs: 0.091 },
  { month: "Apr '23", count: 65,  valueLakhs: 0.076 },
  { month: "May '23", count: 60,  valueLakhs: 0.070 },
  { month: "Jun '23", count: 70,  valueLakhs: 0.082 },
  { month: "Jul '23", count: 82,  valueLakhs: 0.096 },
  { month: "Aug '23", count: 75,  valueLakhs: 0.088 },
  { month: "Sep '23", count: 88,  valueLakhs: 0.103 },
  { month: "Oct '23", count: 92,  valueLakhs: 0.108 },
  { month: "Nov '23", count: 85,  valueLakhs: 0.100 },
  { month: "Dec '23", count: 106, valueLakhs: 0.124 },
]

export const reissueByBU: ReissueBURow[] = [
  { bu: 'ABC Services Ltd',    reissueCount: 412, value: 0.482, pctOfOriginal: 2.18 },
  { bu: 'ABC Transformation',  reissueCount: 198, value: 0.232, pctOfOriginal: 2.09 },
  { bu: 'ABC Marketing',       reissueCount:  86, value: 0.101, pctOfOriginal: 2.05 },
  { bu: 'ABC Payment',         reissueCount:  72, value: 0.084, pctOfOriginal: 2.01 },
  { bu: 'ABC International',   reissueCount:  43, value: 0.051, pctOfOriginal: 1.74 },
]

// ─── Aggregated export for useSpendSummary hook ───────────────────────────────

export const spendSummaryData: SpendSummaryData = {
  kpis:         financeKPIs,
  spendTrend,
  sankey:       spendSankey,
  domInt: {
    ...domIntSummary,
    monthly: domIntMonthly,
  },
  byBUFunction,
  reissue: {
    totalValue: 0.95,
    totalCount: 811,
    avgCost:    1171,
    monthly:    reissueMonthly,
    byBU:       reissueByBU,
  },
}

// ─── Page 4.2 — Refunds & Cancellations ──────────────────────────────────────

export const refundKPIs: RefundKPI[] = [
  { id: 'total-refunds',  label: 'Total Refunds',      value: '3,021',  raw: 3021,    severity: 'normal' },
  { id: 'refund-value',   label: 'Refund Value',        value: '₹5.05L', raw: 505000,  severity: 'amber'  },
  { id: 'refund-rate',    label: 'Refund Rate',         value: '17.3%',  raw: 17.3,    severity: 'amber'  },
  { id: 'refund-pct-gross', label: '% of Gross Spend', value: '12.5%',  raw: 12.5,    severity: 'amber'  },
  { id: 'penalty-paid',   label: 'Penalty Paid',        value: '₹0',     raw: 0,        severity: 'normal', note: 'Penalty data pending from live TMC feed' },
]


// Monthly refund trend (Jan–Dec 2023)
export const refundMonthly: RefundMonthPoint[] = [
  { month: "Jan '23", count: 218, valueLakhs: 0.365 },
  { month: "Feb '23", count: 196, valueLakhs: 0.328 },
  { month: "Mar '23", count: 274, valueLakhs: 0.458 },
  { month: "Apr '23", count: 230, valueLakhs: 0.385 },
  { month: "May '23", count: 210, valueLakhs: 0.351 },
  { month: "Jun '23", count: 240, valueLakhs: 0.402 },
  { month: "Jul '23", count: 268, valueLakhs: 0.448 },
  { month: "Aug '23", count: 254, valueLakhs: 0.425 },
  { month: "Sep '23", count: 292, valueLakhs: 0.488 },
  { month: "Oct '23", count: 320, valueLakhs: 0.535 },
  { month: "Nov '23", count: 300, valueLakhs: 0.502 },
  { month: "Dec '23", count: 319, valueLakhs: 0.534 },
]

// Cancellation flow Sankey: Bookings → Status → Airline → Outcome
// Counts (not ₹ values)
export const cancellationSankey: SpendSankeyData = {
  nodes: [
    { id: 'all',       label: 'All Bookings 21,261',  color: CHART_COLORS.tertiary   },
    { id: 'completed', label: 'Completed 17,429',     color: CHART_COLORS.secondary  },
    { id: 'cancelled', label: 'Cancelled 3,021',      color: CHART_COLORS.danger     },
    { id: 'reissued',  label: 'Reissued 811',         color: CHART_COLORS.warning    },
    { id: 'indigo',    label: 'IndiGo 934',           color: CHART_COLORS.danger     },
    { id: 'vistara',   label: 'Vistara 882',          color: CHART_COLORS.danger     },
    { id: 'spicejet',  label: 'SpiceJet 434',         color: CHART_COLORS.danger     },
    { id: 'airindia',  label: 'Air India 275',        color: CHART_COLORS.danger     },
    { id: 'gofirst',   label: 'Go First 182',         color: CHART_COLORS.danger     },
    { id: 'others',    label: 'Others 314',           color: CHART_COLORS.danger     },
    { id: 'recovered', label: 'CN Received',          color: CHART_COLORS.secondary  },
    { id: 'pending',   label: 'CN Pending',           color: CHART_COLORS.warning    },
  ],
  links: [
    // All → Status
    { source: 'all',      target: 'completed', value: 17429 },
    { source: 'all',      target: 'cancelled', value: 3021  },
    { source: 'all',      target: 'reissued',  value: 811   },
    // Cancelled → Airline
    { source: 'cancelled', target: 'indigo',   value: 934  },
    { source: 'cancelled', target: 'vistara',  value: 882  },
    { source: 'cancelled', target: 'spicejet', value: 434  },
    { source: 'cancelled', target: 'airindia', value: 275  },
    { source: 'cancelled', target: 'gofirst',  value: 182  },
    { source: 'cancelled', target: 'others',   value: 314  },
    // Airline → Outcome (approximate: 70% CN received, 30% pending)
    { source: 'indigo',    target: 'recovered', value: 654 },
    { source: 'indigo',    target: 'pending',   value: 280 },
    { source: 'vistara',   target: 'recovered', value: 617 },
    { source: 'vistara',   target: 'pending',   value: 265 },
    { source: 'spicejet',  target: 'recovered', value: 304 },
    { source: 'spicejet',  target: 'pending',   value: 130 },
    { source: 'airindia',  target: 'recovered', value: 193 },
    { source: 'airindia',  target: 'pending',   value: 82  },
    { source: 'gofirst',   target: 'recovered', value: 127 },
    { source: 'gofirst',   target: 'pending',   value: 55  },
    { source: 'others',    target: 'recovered', value: 220 },
    { source: 'others',    target: 'pending',   value: 94  },
  ],
}

// Refund by airline (sorted by count desc)
export const refundByAirline: RefundByAirlineRow[] = [
  { airline: 'IndiGo',       refundCount: 934, valueLakhs: 1.567, refundRate: 18.2 },
  { airline: 'Vistara',      refundCount: 882, valueLakhs: 1.480, refundRate: 17.6 },
  { airline: 'SpiceJet',     refundCount: 434, valueLakhs: 0.728, refundRate: 16.9 },
  { airline: 'Air India',    refundCount: 275, valueLakhs: 0.461, refundRate: 14.8 },
  { airline: 'Go First',     refundCount: 182, valueLakhs: 0.305, refundRate: 15.1 },
  { airline: 'Air Asia',     refundCount:  55, valueLakhs: 0.092, refundRate: 12.3 },
  { airline: 'Emirates',     refundCount:  42, valueLakhs: 0.070, refundRate: 10.5 },
  { airline: 'Others',       refundCount: 217, valueLakhs: 0.347, refundRate: 11.2 },
]

// Refund by segment — summary + monthly rate trend
export const refundBySegment = {
  domCount:  2310,
  domValue:  3.870,
  intlCount:  711,
  intlValue:  1.180,
  monthly: [
    { month: "Jan '23", domRate: 16.8, intlRate: 14.2 },
    { month: "Feb '23", domRate: 15.9, intlRate: 13.8 },
    { month: "Mar '23", domRate: 17.4, intlRate: 14.9 },
    { month: "Apr '23", domRate: 16.5, intlRate: 14.4 },
    { month: "May '23", domRate: 15.8, intlRate: 13.5 },
    { month: "Jun '23", domRate: 16.9, intlRate: 14.6 },
    { month: "Jul '23", domRate: 17.2, intlRate: 15.1 },
    { month: "Aug '23", domRate: 16.7, intlRate: 14.8 },
    { month: "Sep '23", domRate: 17.8, intlRate: 15.6 },
    { month: "Oct '23", domRate: 18.1, intlRate: 15.9 },
    { month: "Nov '23", domRate: 17.5, intlRate: 15.3 },
    { month: "Dec '23", domRate: 18.4, intlRate: 16.1 },
  ] as RefundBySegmentPoint[],
}

// Refund by BU — full table
export const refundByBU: RefundByBURow[] = [
  {
    bu: 'ABC Services Ltd',
    originalCount: 13452, refundCount: 2331, refundRate: 17.3,
    valueLakhs: 3.910, penaltyLakhs: 0, netRecovery: 3.910, reissueCount: 412,
  },
  {
    bu: 'ABC Transformation',
    originalCount: 2810,  refundCount: 544,  refundRate: 19.4,
    valueLakhs: 0.912, penaltyLakhs: 0, netRecovery: 0.912, reissueCount: 198,
  },
  {
    bu: 'ABC Marketing',
    originalCount: 634,   refundCount: 73,   refundRate: 11.5,
    valueLakhs: 0.122, penaltyLakhs: 0, netRecovery: 0.122, reissueCount: 86,
  },
  {
    bu: 'ABC Payment',
    originalCount: 534,   refundCount: 73,   refundRate: 13.7,
    valueLakhs: 0.106, penaltyLakhs: 0, netRecovery: 0.106, reissueCount: 72,
  },
]

// Top cancelling travellers (net-new, not in Grafana)
export const topCancellers: TopCancellerRow[] = [
  { rank: 1,  name: 'Rajesh Kumar',     bu: 'ABC Services',      cancellations: 48, cancelRate: 34.5, valueLakhs: 0.0804, penaltyLakhs: 0, corpPct: 62 },
  { rank: 2,  name: 'Priya Sharma',     bu: 'ABC Transformation', cancellations: 41, cancelRate: 29.7, valueLakhs: 0.0687, penaltyLakhs: 0, corpPct: 58 },
  { rank: 3,  name: 'Amit Singh',       bu: 'ABC Services',      cancellations: 36, cancelRate: 26.3, valueLakhs: 0.0604, penaltyLakhs: 0, corpPct: 72 },
  { rank: 4,  name: 'Sunita Reddy',     bu: 'ABC Marketing',     cancellations: 31, cancelRate: 24.0, valueLakhs: 0.0520, penaltyLakhs: 0, corpPct: 45 },
  { rank: 5,  name: 'Vikram Mehta',     bu: 'ABC Payment',       cancellations: 28, cancelRate: 22.6, valueLakhs: 0.0469, penaltyLakhs: 0, corpPct: 68 },
  { rank: 6,  name: 'Deepa Nair',       bu: 'ABC Services',      cancellations: 25, cancelRate: 20.8, valueLakhs: 0.0419, penaltyLakhs: 0, corpPct: 80 },
  { rank: 7,  name: 'Arjun Patel',      bu: 'ABC Transformation', cancellations: 22, cancelRate: 19.3, valueLakhs: 0.0369, penaltyLakhs: 0, corpPct: 55 },
  { rank: 8,  name: 'Kavitha Iyer',     bu: 'ABC Services',      cancellations: 19, cancelRate: 17.6, valueLakhs: 0.0319, penaltyLakhs: 0, corpPct: 74 },
  { rank: 9,  name: 'Ravi Krishnan',    bu: 'ABC Marketing',     cancellations: 17, cancelRate: 16.0, valueLakhs: 0.0285, penaltyLakhs: 0, corpPct: 41 },
  { rank: 10, name: 'Meena Gupta',      bu: 'ABC Services',      cancellations: 15, cancelRate: 14.8, valueLakhs: 0.0251, penaltyLakhs: 0, corpPct: 87 },
]

// Credit note tracking (CN_NUMBER / CN_DATE — partially filled in demo)
export const creditNoteData = {
  avgDaysToNote: 12,   // avg days from INV_DATE to CN_DATE where CN_DATE not null
  pendingCount:  892,  // REFUND records with no CN_NUMBER
  byAirline: [
    { airline: 'IndiGo',    pendingCount: 280, oldestDate: "Jan 15 '23", pendingValue: 0.469 },
    { airline: 'Vistara',   pendingCount: 265, oldestDate: "Jan 22 '23", pendingValue: 0.444 },
    { airline: 'SpiceJet',  pendingCount: 130, oldestDate: "Feb 8 '23",  pendingValue: 0.218 },
    { airline: 'Air India', pendingCount:  82, oldestDate: "Feb 14 '23", pendingValue: 0.137 },
    { airline: 'Go First',  pendingCount:  55, oldestDate: "Mar 2 '23",  pendingValue: 0.092 },
    { airline: 'Others',    pendingCount:  80, oldestDate: "Jan 28 '23", pendingValue: 0.134 },
  ] as CreditNoteRow[],
}

// Waterfall bridge: Gross → Refunds → Penalty → Net
export const refundWaterfallData: WaterfallItem[] = [
  { name: 'Gross Air Spend',   value:  40.34, type: 'start',  label: '₹40.34L (17,429 tickets)'        },
  { name: 'Refunds Recovered', value:  -5.05, type: 'deduct', label: '−₹5.05L (3,021 cancellations)'   },
  { name: 'Penalty / Charges', value:   0,    type: 'add',    label: '₹0 — Penalty field null in demo'  },
  { name: 'Net Air Spend',     value:  35.29, type: 'total',  label: '₹35.29L net after refunds'        },
]

export const refundWaterfallAnnotation =
  '₹5.05L recovered from 3,021 cancellations · Penalty = ₹0 (data gap)'

export const refundWaterfallLegend: Array<{ color: string; label: string }> = [
  { color: CHART_COLORS.tertiary,  label: 'Starting amount'      },
  { color: CHART_COLORS.secondary, label: 'Recovered (positive)' },
  { color: CHART_COLORS.danger,    label: 'Added cost'           },
  { color: CHART_COLORS.primary,   label: 'Net total'            },
]

// ─── Aggregated export for useRefundsCancellations hook ───────────────────────

export const refundsCancellationsData: RefundsCancellationsData = {
  kpis:                refundKPIs,
  monthly:             refundMonthly,
  cancellationSankey,
  waterfallData:       refundWaterfallData,
  waterfallAnnotation: refundWaterfallAnnotation,
  waterfallLegend:     refundWaterfallLegend,
  byAirline:           refundByAirline,
  bySegment:           refundBySegment,
  byBU:                refundByBU,
  topCancellers,
  creditNotes:         creditNoteData,
}

// ─── Page 4.3 — Cost Centre Accountability ───────────────────────────────────
// Top CCs from data: INDCORPB (₹1.23L) · NFOG7INT (₹1.20L) · UKGCORPP (₹0.88L) · EBTDAINT (₹0.85L)

export const ccKPIs: CostCentreKPI[] = [
  { id: 'unique-cc',      label: 'Unique Cost Centres',  value: '24',       raw: 24     },
  { id: 'unique-project', label: 'Unique Project Codes', value: '18',       raw: 18     },
  { id: 'top-cc-spend',   label: 'Top CC Spend',         value: '₹1.23L',   raw: 123000, sublabel: 'INDCORPB' },
  { id: 'avg-cc-spend',   label: 'Avg Spend / CC',       value: '₹3.17L',   raw: 317000 },
]

export const ccTable: CostCentreRow[] = [
  { code: 'INDCORPB',  bu: 'ABC Services Ltd',     buFunction: 'Operations',  airSpend: 1.23, hotelSpend: 0.84, totalSpend: 2.07, refundRate: 17.3, compliance: 82, reissues: 48 },
  { code: 'NFOG7INT',  bu: 'ABC Transformation',   buFunction: 'Technology',  airSpend: 1.20, hotelSpend: 0.91, totalSpend: 2.11, refundRate: 19.4, compliance: 74, reissues: 41 },
  { code: 'UKGCORPP',  bu: 'ABC Services Ltd',     buFunction: 'Sales',       airSpend: 0.88, hotelSpend: 0.62, totalSpend: 1.50, refundRate: 15.1, compliance: 88, reissues: 32 },
  { code: 'EBTDAINT',  bu: 'ABC Marketing',        buFunction: 'Marketing',   airSpend: 0.85, hotelSpend: 0.54, totalSpend: 1.39, refundRate: 11.5, compliance: 91, reissues: 18 },
  { code: 'CORPB001',  bu: 'ABC Payment',          buFunction: 'Finance',     airSpend: 0.72, hotelSpend: 0.43, totalSpend: 1.15, refundRate: 13.7, compliance: 79, reissues: 22 },
  { code: 'INTLSVC2',  bu: 'ABC Services Ltd',     buFunction: 'Operations',  airSpend: 0.68, hotelSpend: 0.38, totalSpend: 1.06, refundRate: 16.2, compliance: 76, reissues: 29 },
  { code: 'TECHOPS3',  bu: 'ABC Transformation',   buFunction: 'Technology',  airSpend: 0.61, hotelSpend: 0.32, totalSpend: 0.93, refundRate: 18.8, compliance: 71, reissues: 35 },
  { code: 'MKTGDIG4',  bu: 'ABC Marketing',        buFunction: 'Marketing',   airSpend: 0.54, hotelSpend: 0.28, totalSpend: 0.82, refundRate: 10.2, compliance: 94, reissues: 12 },
  { code: 'FINCTL5',   bu: 'ABC Payment',          buFunction: 'Finance',     airSpend: 0.47, hotelSpend: 0.24, totalSpend: 0.71, refundRate: 12.4, compliance: 85, reissues: 16 },
  { code: 'SALEIN6',   bu: 'ABC Services Ltd',     buFunction: 'Sales',       airSpend: 0.42, hotelSpend: 0.20, totalSpend: 0.62, refundRate: 14.9, compliance: 80, reissues: 20 },
  { code: 'HRINT007',  bu: 'ABC Transformation',   buFunction: 'HR',          airSpend: 0.38, hotelSpend: 0.17, totalSpend: 0.55, refundRate: 9.8,  compliance: 96, reissues: 8  },
  { code: 'LEGCOMP8',  bu: 'ABC Services Ltd',     buFunction: 'Legal',       airSpend: 0.34, hotelSpend: 0.15, totalSpend: 0.49, refundRate: 8.5,  compliance: 97, reissues: 5  },
]

// Monthly trend for top 5 CC codes (Jan–Dec 2023)
const TOP5_CC = ['INDCORPB', 'NFOG7INT', 'UKGCORPP', 'EBTDAINT', 'CORPB001'] as const

export const ccTrendCodes: string[] = [...TOP5_CC]

export const ccTrend: CostCentreTrendPoint[] = [
  { month: "Jan '23", INDCORPB: 0.098, NFOG7INT: 0.094, UKGCORPP: 0.068, EBTDAINT: 0.065, CORPB001: 0.055 },
  { month: "Feb '23", INDCORPB: 0.089, NFOG7INT: 0.088, UKGCORPP: 0.062, EBTDAINT: 0.061, CORPB001: 0.051 },
  { month: "Mar '23", INDCORPB: 0.112, NFOG7INT: 0.108, UKGCORPP: 0.079, EBTDAINT: 0.074, CORPB001: 0.064 },
  { month: "Apr '23", INDCORPB: 0.101, NFOG7INT: 0.097, UKGCORPP: 0.072, EBTDAINT: 0.069, CORPB001: 0.058 },
  { month: "May '23", INDCORPB: 0.095, NFOG7INT: 0.092, UKGCORPP: 0.067, EBTDAINT: 0.063, CORPB001: 0.054 },
  { month: "Jun '23", INDCORPB: 0.108, NFOG7INT: 0.104, UKGCORPP: 0.076, EBTDAINT: 0.072, CORPB001: 0.062 },
  { month: "Jul '23", INDCORPB: 0.115, NFOG7INT: 0.111, UKGCORPP: 0.082, EBTDAINT: 0.077, CORPB001: 0.067 },
  { month: "Aug '23", INDCORPB: 0.109, NFOG7INT: 0.105, UKGCORPP: 0.077, EBTDAINT: 0.073, CORPB001: 0.063 },
  { month: "Sep '23", INDCORPB: 0.118, NFOG7INT: 0.114, UKGCORPP: 0.085, EBTDAINT: 0.080, CORPB001: 0.070 },
  { month: "Oct '23", INDCORPB: 0.128, NFOG7INT: 0.124, UKGCORPP: 0.092, EBTDAINT: 0.087, CORPB001: 0.076 },
  { month: "Nov '23", INDCORPB: 0.121, NFOG7INT: 0.117, UKGCORPP: 0.087, EBTDAINT: 0.082, CORPB001: 0.071 },
  { month: "Dec '23", INDCORPB: 0.125, NFOG7INT: 0.121, UKGCORPP: 0.090, EBTDAINT: 0.085, CORPB001: 0.074 },
]

export const projectTable: ProjectRow[] = [
  { code: 'JISCMINDIN', bu: 'ABC Services Ltd',   trips: 473, spend: 1.54, domPct: 78, intlPct: 22, refundRate: 16.8 },
  { code: 'INDCORPBOP', bu: 'ABC Services Ltd',   trips: 464, spend: 1.49, domPct: 82, intlPct: 18, refundRate: 17.1 },
  { code: 'JIHGOINDIN', bu: 'ABC Transformation', trips: 462, spend: 1.47, domPct: 65, intlPct: 35, refundRate: 19.3 },
  { code: 'EVMDAINDIN', bu: 'ABC Transformation', trips: 450, spend: 1.42, domPct: 70, intlPct: 30, refundRate: 18.5 },
  { code: 'MKTGQ1INT',  bu: 'ABC Marketing',      trips: 312, spend: 0.98, domPct: 45, intlPct: 55, refundRate: 11.2 },
  { code: 'TECHINT22',  bu: 'ABC Transformation', trips: 298, spend: 0.94, domPct: 60, intlPct: 40, refundRate: 20.1 },
  { code: 'PAYOPS03',   bu: 'ABC Payment',         trips: 284, spend: 0.89, domPct: 88, intlPct: 12, refundRate: 13.4 },
  { code: 'SALENFR4',   bu: 'ABC Services Ltd',   trips: 267, spend: 0.84, domPct: 72, intlPct: 28, refundRate: 15.6 },
  { code: 'HRGLOBAL5',  bu: 'ABC Transformation', trips: 241, spend: 0.76, domPct: 55, intlPct: 45, refundRate: 9.8  },
  { code: 'LEGCORP6',   bu: 'ABC Services Ltd',   trips: 218, spend: 0.69, domPct: 90, intlPct: 10, refundRate: 8.2  },
]

export const managerData: ManagerRow[] = [
  {
    gmc: 'Vikram Anand',
    teamMembers: 12, totalSpend: 2.84, hotelNights: 186, compliance: 78,
    reports: [
      { name: 'Rajesh Kumar',  spend: 0.52, nights: 34, compliance: 72 },
      { name: 'Priya Sharma',  spend: 0.48, nights: 31, compliance: 65 },
      { name: 'Amit Singh',    spend: 0.44, nights: 29, compliance: 81 },
      { name: 'Neha Gupta',    spend: 0.38, nights: 24, compliance: 88 },
    ],
  },
  {
    gmc: 'Shalini Mehta',
    teamMembers: 9, totalSpend: 2.21, hotelNights: 144, compliance: 85,
    reports: [
      { name: 'Sunita Reddy',  spend: 0.41, nights: 27, compliance: 84 },
      { name: 'Vikram Mehta',  spend: 0.38, nights: 25, compliance: 79 },
      { name: 'Deepa Nair',    spend: 0.34, nights: 22, compliance: 92 },
    ],
  },
  {
    gmc: 'Arun Krishnan',
    teamMembers: 8, totalSpend: 1.87, hotelNights: 122, compliance: 91,
    reports: [
      { name: 'Arjun Patel',   spend: 0.36, nights: 24, compliance: 90 },
      { name: 'Kavitha Iyer',  spend: 0.31, nights: 20, compliance: 95 },
      { name: 'Ravi K',        spend: 0.27, nights: 17, compliance: 88 },
    ],
  },
  {
    gmc: 'Pooja Nambiar',
    teamMembers: 7, totalSpend: 1.56, hotelNights: 102, compliance: 93,
    reports: [
      { name: 'Meena Gupta',   spend: 0.29, nights: 19, compliance: 96 },
      { name: 'Anand Pillai',  spend: 0.26, nights: 17, compliance: 91 },
      { name: 'Divya Rao',     spend: 0.23, nights: 15, compliance: 93 },
    ],
  },
]

export const costCentreData: CostCentreData = {
  kpis:       ccKPIs,
  table:      ccTable,
  trendTop5:  ccTrend,
  trendCodes: ccTrendCodes,
  projects:   projectTable,
  managers:   managerData,
}
