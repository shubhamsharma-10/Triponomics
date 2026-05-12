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
