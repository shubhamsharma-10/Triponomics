// lib/mock/overview.mock.ts
// Drives: app/(dashboard)/dashboard/overview/page.tsx
// Hook:   hooks/useOverviewData.ts

import type {
  ProgrammeHealthCard,
  AnomalyAlert,
  SavingsWaterfallSummary,
  SavingsLever,
  BuRiskBubble,
  CrossModuleInsight,
  SpendPulseItem,
} from '@/types/analytics'

// ─── Section A — Programme Health Scorecard ───────────────────────────────────

export const programmeHealthCards: ProgrammeHealthCard[] = [
  {
    id:           'total-spend',
    label:        'Total Spend',
    value:        7676000,
    formatted:    '₹76.76L',
    delta:        +12.3,
    deltaLabel:   'vs prior period',
    deltaInverse: false,
    sublabel:     'Air ₹54.61L · Hotel ₹22.15L',
    status:       'neutral',
    drilldown:    '/dashboard/finance/summary',
    preFilter:    { dateRange: true },
  },
  {
    id:           'policy-compliance',
    label:        'Policy Compliance',
    value:        34.2,
    formatted:    '34.2%',
    delta:        -5.8,
    deltaLabel:   'vs prior period',
    deltaInverse: false,
    sublabel:     '2,487 of 3,611 trips violated policy',
    status:       'red',
    drilldown:    '/dashboard/compliance/violations',
    preFilter:    { dateRange: true },
  },
  {
    id:           'recoverable-savings',
    label:        'Recoverable Savings',
    value:        1240000,
    formatted:    '₹12.4L',
    delta:        null,
    deltaLabel:   null,
    deltaInverse: false,
    sublabel:     'Advance booking ₹5.2L · Preferred airline ₹4.8L · Cabin class ₹2.4L',
    status:       'amber',
    drilldown:    null,
    preFilter:    null,
  },
  {
    id:           'refund-rate',
    label:        'Refund Rate',
    value:        17.3,
    formatted:    '17.3%',
    delta:        +2.1,
    deltaLabel:   'vs prior period',
    deltaInverse: true,
    sublabel:     '₹8.4L in refunds this period',
    status:       'red',
    drilldown:    '/dashboard/finance/refunds',
    preFilter:    { dateRange: true },
  },
  {
    id:           'preferred-airline',
    label:        'Preferred Airline Usage',
    value:        82,
    formatted:    '82%',
    delta:        -3.0,
    deltaLabel:   'vs prior period',
    deltaInverse: false,
    sublabel:     'Target: 85% · Gap: 3 pts',
    status:       'amber',
    drilldown:    '/dashboard/air/suppliers',
    preFilter:    { corpRetail: 'retail' },
  },
  {
    id:           'hotel-corp-rate',
    label:        'Hotel Corporate Rate',
    value:        65,
    formatted:    '65%',
    delta:        -4.2,
    deltaLabel:   'vs prior period',
    deltaInverse: false,
    sublabel:     'Target: 75% · Gap: 10 pts',
    status:       'red',
    drilldown:    '/dashboard/hotel/spend',
    preFilter:    { corpRetail: 'retail' },
  },
]

// ─── Section B-Right — Live Anomaly Feed ──────────────────────────────────────

export const anomalyAlerts: AnomalyAlert[] = [
  {
    id:        'a1',
    severity:  'red',
    title:     'ABC TRANSFORMATION — Compliance dropped',
    detail:    '84% → 71% this month vs last month · 3,806 trips',
    module:    'Compliance',
    drilldown: '/dashboard/compliance/violations',
    preFilter: { month: '2024-03', bu: 'ABC TRANSFORMATION' },
  },
  {
    id:        'a2',
    severity:  'red',
    title:     'Refund rate hit 18% — highest in 6 months',
    detail:    '₹3.2L in refunds · March 2024',
    module:    'Finance',
    drilldown: '/dashboard/finance/refunds',
    preFilter: { month: '2024-03' },
  },
  {
    id:        'a3',
    severity:  'red',
    title:     'ABC INTL PTE LTD — 0% compliant',
    detail:    '₹7.69L spend with zero policy-compliant trips',
    module:    'Compliance',
    drilldown: '/dashboard/compliance/violations',
    preFilter: { bu: 'ABC INTL PTE LTD' },
  },
  {
    id:        'a4',
    severity:  'red',
    title:     'Hotel retail rate usage at 35%',
    detail:    'Up from 28% last month — above 25% threshold',
    module:    'Hotel',
    drilldown: '/dashboard/hotel/spend',
    preFilter: { corpRetail: 'retail' },
  },
  {
    id:        'a5',
    severity:  'amber',
    title:     'Last-minute bookings surged to 31%',
    detail:    'AP ≤ 3 days · Above 25% threshold · This period',
    module:    'Compliance',
    drilldown: '/dashboard/compliance/violations',
    preFilter: { apWindow: 'last-minute' },
  },
  {
    id:        'a6',
    severity:  'amber',
    title:     'Preferred airline usage fell below target',
    detail:    'Corp fare: 82% vs 85% target · This month',
    module:    'Air',
    drilldown: '/dashboard/air/suppliers',
    preFilter: { corpRetail: 'retail' },
  },
  {
    id:        'a7',
    severity:  'amber',
    title:     'ABC SERVICES — spend up 14% month-on-month',
    detail:    '₹22.15L total · Largest BU by spend',
    module:    'Finance',
    drilldown: '/dashboard/finance/summary',
    preFilter: { bu: 'ABC SERVICES LTD' },
  },
]

// ─── Section B-Left — Savings Command Panel ───────────────────────────────────

export const savingsWaterfall: SavingsWaterfallSummary = {
  currentSpend:   7676000,
  optimisedSpend: 6436000,
  totalSavings:   1240000,
}

export const savingsLevers: SavingsLever[] = [
  {
    id:            'advance-booking',
    icon:          'Zap',
    label:         'Advance Booking',
    description:   'Non-AP trips booked ≤3 days before travel',
    savingsINR:    520000,
    tripsAffected: 847,
    compliancePct: 31,
    drilldown:     '/dashboard/compliance/violations',
    preFilter:     { tab: 'advance-purchase' },
  },
  {
    id:            'preferred-airline',
    icon:          'Plane',
    label:         'Preferred Airline',
    description:   'Retail fare trips that could use corp rates',
    savingsINR:    480000,
    tripsAffected: 612,
    compliancePct: 82,
    drilldown:     '/dashboard/air/suppliers',
    preFilter:     { corpRetail: 'retail' },
  },
  {
    id:            'cabin-class',
    icon:          'Star',
    label:         'Cabin Class',
    description:   'Business/First trips vs economy equivalents',
    savingsINR:    240000,
    tripsAffected: 128,
    compliancePct: 96,
    drilldown:     '/dashboard/compliance/violations',
    preFilter:     { tab: 'cabin-class' },
  },
]

// ─── Section C — Organisation Risk Map ───────────────────────────────────────

export const buRiskBubbles: BuRiskBubble[] = [
  {
    bu:            'ABC INTL PTE LTD',
    compliancePct: 0,
    spendINR:      769000,
    tripCount:     203,
    topViolation:  'No corp fare',
    riskZone:      'act-now',
    drilldown:     '/dashboard/compliance/risk',
    preFilter:     { bu: 'ABC INTL PTE LTD' },
  },
  {
    bu:            'ABC MARKETING LTD',
    compliancePct: 0,
    spendINR:      38000,
    tripCount:     14,
    topViolation:  'No corp fare',
    riskZone:      'act-now',
    drilldown:     '/dashboard/compliance/risk',
    preFilter:     { bu: 'ABC MARKETING LTD' },
  },
  {
    bu:            'ABC TRANSFORMATION',
    compliancePct: 21.1,
    spendINR:      910000,
    tripCount:     487,
    topViolation:  'Late booking',
    riskZone:      'act-now',
    drilldown:     '/dashboard/compliance/risk',
    preFilter:     { bu: 'ABC TRANSFORMATION' },
  },
  {
    bu:            'ABC PAYMENT SOLUTIONS',
    compliancePct: 37.2,
    spendINR:      102000,
    tripCount:     89,
    topViolation:  'Retail fare',
    riskZone:      'monitor',
    drilldown:     '/dashboard/compliance/risk',
    preFilter:     { bu: 'ABC PAYMENT SOLUTIONS' },
  },
  {
    bu:            'ABC SERVICES LTD',
    compliancePct: 40.7,
    spendINR:      2215000,
    tripCount:     1204,
    topViolation:  'Late booking',
    riskZone:      'monitor',
    drilldown:     '/dashboard/compliance/risk',
    preFilter:     { bu: 'ABC SERVICES LTD' },
  },
]

// ─── Section D — Cross-Module Intelligence ───────────────────────────────────

export const crossModuleInsights: CrossModuleInsight[] = [
  {
    id:      'spend-compliance-mismatch',
    icon:    'AlertTriangle',
    type:    'risk',
    title:   'Spend-compliance mismatch',
    body:    'ABC TRANSFORMATION spends ₹9.10L (2nd highest) but has only 21% compliance. Estimated recoverable: ₹1.8L.',
    sources: ['Finance', 'Compliance'],
    actions: [
      { label: 'View Finance',    drilldown: '/dashboard/finance/summary',       preFilter: { bu: 'ABC TRANSFORMATION' } },
      { label: 'View Compliance', drilldown: '/dashboard/compliance/violations',  preFilter: { bu: 'ABC TRANSFORMATION' } },
    ],
  },
  {
    id:      'late-booking-refund-correlation',
    icon:    'TrendingDown',
    type:    'anomaly',
    title:   'Cancellation pattern detected',
    body:    'BUs with avg advance purchase < 4 days have 2.3× higher refund rates. This period: ₹3.8L in refunds from late bookings.',
    sources: ['Finance', 'Compliance'],
    actions: [
      { label: 'View Refunds',       drilldown: '/dashboard/finance/refunds',       preFilter: { apWindow: 'last-minute' } },
      { label: 'View AP Compliance', drilldown: '/dashboard/compliance/violations',  preFilter: { tab: 'advance-purchase' } },
    ],
  },
  {
    id:      'busiest-route-low-compliance',
    icon:    'Plane',
    type:    'trend',
    title:   'Busiest route, lowest compliance',
    body:    'DEL→BOM (1,229 trips) — highest traffic route — has only 61% corp fare usage. Preferred rate would save ₹2.1L.',
    sources: ['Air', 'Compliance'],
    actions: [
      { label: 'View Route',      drilldown: '/dashboard/air/routes',    preFilter: { route: 'DEL-BOM' } },
      { label: 'View Suppliers',  drilldown: '/dashboard/air/suppliers', preFilter: { route: 'DEL-BOM' } },
    ],
  },
]

// ─── Section E — Spend Pulse ──────────────────────────────────────────────────

export const spendPulse: SpendPulseItem[] = [
  {
    id:        'air-spend',
    label:     'Air Spend',
    unit:      'INR',
    current:   5461000,
    delta:     +8.2,
    status:    'neutral',
    drilldown: '/dashboard/air/spend',
    points:    [3800000, 4100000, 4400000, 3900000, 5100000, 5461000],
  },
  {
    id:        'hotel-spend',
    label:     'Hotel Spend',
    unit:      'INR',
    current:   2215000,
    delta:     +3.7,
    status:    'neutral',
    drilldown: '/dashboard/hotel/spend',
    points:    [1800000, 1950000, 2100000, 1870000, 2050000, 2215000],
  },
  {
    id:        'refund-rate',
    label:     'Refund Rate',
    unit:      'percent',
    current:   17.3,
    delta:     +2.1,
    status:    'red',
    drilldown: '/dashboard/finance/refunds',
    points:    [11.2, 12.8, 14.1, 13.6, 15.2, 17.3],
  },
  {
    id:        'compliance',
    label:     'Compliance %',
    unit:      'percent',
    current:   34.2,
    delta:     -5.8,
    status:    'red',
    drilldown: '/dashboard/compliance/violations',
    points:    [48.1, 44.3, 41.8, 39.2, 40.0, 34.2],
  },
]
