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
    avgCost:    1171,   // INR per reissue
    monthly:    reissueMonthly,
    byBU:       reissueByBU,
  },
}
