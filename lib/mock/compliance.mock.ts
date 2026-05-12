// lib/mock/compliance.mock.ts
// Compliance & Risk mock data — Pages 5.1 / 5.2 / 5.3

import { CHART_COLORS } from '@/lib/utils/constants'
import type {
  ComplianceKPI,
  ComplianceTrendPoint,
  ViolationSegment,
  BUComplianceRow,
  SegmentCompliancePoint,
  APBucketData,
  ComplianceOverviewData,
  LastMinuteTabData,
  NonPreferredTabData,
  PremiumClassTabData,
  OffPolicyHotelTabData,
  ViolationDrilldownData,
} from '@/types/compliance'

// ─── Section A — KPIs ─────────────────────────────────────────────────────────

export const complianceKPIs: ComplianceKPI[] = [
  { id: 'overall-compliance',   label: 'Overall Compliance %',    value: '34.2%',  raw: 34.2,   delta: -2.1, severity: 'red',   sublabel: '6,230 of 18,240 trips' },
  { id: 'non-compliant-trips',  label: 'Non-Compliant Trips',     value: '12,010', raw: 12010,              severity: 'red',   sublabel: '65.8% of all trips' },
  { id: 'cost-non-compliance',  label: 'Cost of Non-Compliance',  value: '₹8.42L', raw: 842000,             severity: 'amber', sublabel: 'Excess spend vs policy fares' },
  { id: 'high-risk-bus',        label: "High-Risk BU's",          value: '3',      raw: 3,                  severity: 'red',   sublabel: '3 BUs below 60% compliance' },
  { id: 'policy-trend',         label: 'Policy Improving?',       value: '↓ 2.1%', raw: -2.1,   delta: -2.1, severity: 'red',   sublabel: 'vs prior period' },
]

// ─── Section B — Compliance Trend ────────────────────────────────────────────

export const complianceTrend: ComplianceTrendPoint[] = [
  { month: "Jan '23", overall: 36.8, air: 33.9, hotel: 64.5 },
  { month: "Feb '23", overall: 35.2, air: 32.4, hotel: 62.1 },
  { month: "Mar '23", overall: 37.4, air: 34.6, hotel: 65.8 },
  { month: "Apr '23", overall: 35.9, air: 33.1, hotel: 63.4 },
  { month: "May '23", overall: 34.7, air: 31.8, hotel: 61.9 },
  { month: "Jun '23", overall: 33.5, air: 30.7, hotel: 60.4 },
  { month: "Jul '23", overall: 32.8, air: 29.9, hotel: 59.7 },
  { month: "Aug '23", overall: 33.9, air: 31.1, hotel: 61.2 },
  { month: "Sep '23", overall: 34.2, air: 31.4, hotel: 62.8 },
  { month: "Oct '23", overall: 33.1, air: 30.2, hotel: 60.6 },
  { month: "Nov '23", overall: 34.6, air: 31.8, hotel: 62.3 },
  { month: "Dec '23", overall: 34.2, air: 31.4, hotel: 62.0 },
]

// ─── Section C — Violation Breakdown ─────────────────────────────────────────

export const violationSegments: ViolationSegment[] = [
  { key: 'on-policy',     label: 'On-Policy',            count: 6230, pct: 34.2, color: CHART_COLORS.primary    },
  { key: 'last-minute',   label: 'Last-Minute (0–3d)',   count: 6202, pct: 34.0, color: CHART_COLORS.danger     },
  { key: 'non-preferred', label: 'Non-Preferred Airline', count: 3792, pct: 20.8, color: CHART_COLORS.warning    },
  { key: 'premium-class', label: 'Premium Class',         count: 783,  pct: 4.3,  color: CHART_COLORS.tertiary   },
  { key: 'hotel-retail',  label: 'Off-Policy Hotel',      count: 2637, pct: 14.5, color: CHART_COLORS.quaternary },
]

// ─── Section D Left — BU Table ────────────────────────────────────────────────

export const buComplianceTable: BUComplianceRow[] = [
  { bu: 'ABC INTL PTE LTD',      totalTrips: 897,   compliant: 0,    compliancePct: 0,    risk: 'critical', topViolation: 'Last-Minute',  trend: 'flat' },
  { bu: 'ABC MARKETING LTD',     totalTrips: 158,   compliant: 0,    compliancePct: 0,    risk: 'critical', topViolation: 'Non-Preferred', trend: 'down' },
  { bu: 'ABC TRANSFORMATION',    totalTrips: 3806,  compliant: 801,  compliancePct: 21.1, risk: 'high',     topViolation: 'Last-Minute',  trend: 'down' },
  { bu: 'ABC PAYMENT SOLUTIONS', totalTrips: 2488,  compliant: 925,  compliancePct: 37.2, risk: 'medium',   topViolation: 'Non-Preferred', trend: 'up'   },
  { bu: 'ABC SERVICES LTD',      totalTrips: 10891, compliant: 4504, compliancePct: 40.7, risk: 'medium',   topViolation: 'Last-Minute',  trend: 'flat' },
]

// ─── Section D Right — Segment Compliance ─────────────────────────────────────

export const segmentCompliance = {
  domPct:  38.5,
  intlPct: 22.8,
  monthly: [
    { month: "Jan '23", dom: 40.2, intl: 24.8 }, { month: "Feb '23", dom: 38.7, intl: 23.4 },
    { month: "Mar '23", dom: 41.1, intl: 25.6 }, { month: "Apr '23", dom: 39.4, intl: 24.1 },
    { month: "May '23", dom: 37.8, intl: 23.0 }, { month: "Jun '23", dom: 36.5, intl: 21.9 },
    { month: "Jul '23", dom: 35.9, intl: 21.2 }, { month: "Aug '23", dom: 37.2, intl: 22.4 },
    { month: "Sep '23", dom: 38.5, intl: 22.8 }, { month: "Oct '23", dom: 37.1, intl: 21.6 },
    { month: "Nov '23", dom: 38.8, intl: 23.1 }, { month: "Dec '23", dom: 38.5, intl: 22.8 },
  ] as SegmentCompliancePoint[],
}

// ─── Section E — Advance Purchase Distribution ────────────────────────────────

export const apDistribution = {
  buckets: [
    { bucket: '0 days',    count: 1301, isPolicy: false },
    { bucket: '1–3 days',  count: 4901, isPolicy: false },
    { bucket: '4–7 days',  count: 4980, isPolicy: false },
    { bucket: '8–14 days', count: 4033, isPolicy: true  },
    { bucket: '15+ days',  count: 3025, isPolicy: true  },
  ] as APBucketData[],
  policyThreshold:   7,
  avgDays:           6.4,
  belowThresholdPct: 34.0,
}

export const complianceOverviewData: ComplianceOverviewData = {
  kpis:         complianceKPIs,
  trend:        complianceTrend,
  violations:   violationSegments,
  buTable:      buComplianceTable,
  segmentCards: segmentCompliance,
  apDistribution,
}

// ─── Page 5.2 — Tab 1: Last-Minute Booking ───────────────────────────────────

const lmMonths = ["Jan '23","Feb '23","Mar '23","Apr '23","May '23","Jun '23","Jul '23","Aug '23","Sep '23","Oct '23","Nov '23","Dec '23"]

export const lastMinuteData: LastMinuteTabData = {
  kpis: [
    { id: 'lm-trips',   label: 'Last-Minute Trips',    value: '6,202',  delta: -1.2, sublabel: 'ADV_PURCHASE ≤ 3 days' },
    { id: 'lm-pct',     label: '% of Total Trips',     value: '34.0%',  delta: -0.8, sublabel: 'vs 34.8% prior period' },
    { id: 'lm-premium', label: 'Cost Premium',          value: '₹2.84L',             sublabel: 'Excess vs 15+ day fares' },
    { id: 'lm-avg-ap',  label: 'Avg AP Days (violators)', value: '2.1d',             sublabel: 'Policy: 7 days minimum' },
  ],
  monthlyTrend: lmMonths.map((month, i) => ({
    month,
    pct: [35.2, 33.8, 36.1, 34.7, 33.4, 32.6, 31.9, 33.1, 34.3, 33.8, 34.9, 34.0][i],
  })),
  byBU: [
    { name: 'ABC INTL PTE LTD',      value: 897  },
    { name: 'ABC TRANSFORMATION',    value: 2184 },
    { name: 'ABC SERVICES LTD',      value: 2598 },
    { name: 'ABC PAYMENT SOLUTIONS', value: 387  },
    { name: 'ABC MARKETING LTD',     value: 136  },
  ],
  byRoute: [
    { name: 'DEL → BOM', value: 412 }, { name: 'BOM → DEL', value: 388 },
    { name: 'DEL → HYD', value: 301 }, { name: 'BOM → BLR', value: 278 },
    { name: 'DEL → BLR', value: 254 }, { name: 'HYD → DEL', value: 231 },
    { name: 'BLR → DEL', value: 198 }, { name: 'MAA → DEL', value: 175 },
    { name: 'DEL → MAA', value: 162 }, { name: 'BOM → HYD', value: 143 },
  ],
  costByBucket: [
    { bucket: '0 days',    avgFare: 7843 },
    { bucket: '1–3 days',  avgFare: 6812 },
    { bucket: '4–7 days',  avgFare: 5241 },
    { bucket: '8–14 days', avgFare: 4124 },
    { bucket: '15+ days',  avgFare: 3567 },
  ],
  topOffenders: [
    { name: 'Rahul Sharma',   bu: 'ABC TRANSFORMATION',    trips: 28, avgAP: 1.2, premium: '₹18,420' },
    { name: 'Priya Mehta',    bu: 'ABC SERVICES LTD',      trips: 24, avgAP: 1.8, premium: '₹15,960' },
    { name: 'Vikram Nair',    bu: 'ABC INTL PTE LTD',      trips: 22, avgAP: 0.9, premium: '₹14,520' },
    { name: 'Sunita Reddy',   bu: 'ABC TRANSFORMATION',    trips: 19, avgAP: 2.1, premium: '₹12,540' },
    { name: 'Amit Patel',     bu: 'ABC PAYMENT SOLUTIONS', trips: 17, avgAP: 1.5, premium: '₹11,220' },
    { name: 'Deepa Krishnan', bu: 'ABC SERVICES LTD',      trips: 15, avgAP: 2.4, premium: '₹9,900'  },
  ],
}

// ─── Page 5.2 — Tab 2: Non-Preferred Airline ─────────────────────────────────

export const nonPreferredData: NonPreferredTabData = {
  kpis: [
    { id: 'np-trips',   label: 'Retail Fare Trips',       value: '3,792',  delta: 2.1,  sublabel: 'CORP_FARE = Retail' },
    { id: 'np-spend',   label: 'Retail Spend',            value: '₹3.24L',             sublabel: 'Non-contracted fares' },
    { id: 'np-savings', label: 'Missed Savings',          value: '₹0.68L',             sublabel: 'Retail ATP − Corp ATP × count' },
    { id: 'np-pref',    label: 'Preferred Utilization',   value: '82%',    delta: -1.0, sublabel: 'Target: 85%' },
  ],
  preferredPct: 82,
  targetPct:    85,
  byAirline: [
    { airline: 'IndiGo',   corp: 5842, retail: 1241 },
    { airline: 'Air India', corp: 3218, retail: 892  },
    { airline: 'SpiceJet', corp: 2104, retail: 784   },
    { airline: 'Vistara',  corp: 1876, retail: 621   },
    { airline: 'GoAir',    corp: 912,  retail: 254   },
  ],
  byBU: [
    { name: 'ABC INTL PTE LTD',      value: 897 },
    { name: 'ABC MARKETING LTD',     value: 158 },
    { name: 'ABC TRANSFORMATION',    value: 1124 },
    { name: 'ABC PAYMENT SOLUTIONS', value: 842  },
    { name: 'ABC SERVICES LTD',      value: 771  },
  ],
  monthlyTrend: lmMonths.map((month, i) => ({
    month,
    pct: [80.1, 81.2, 79.8, 82.4, 83.1, 82.7, 81.9, 82.3, 83.4, 82.8, 81.6, 82.0][i],
  })),
  detailTable: [
    { name: 'Ravi Kumar',    airline: 'SpiceJet', route: 'DEL→BOM', retail: '₹8,420', corp: '₹6,180', delta: '₹2,240' },
    { name: 'Asha Singh',    airline: 'GoAir',    route: 'BOM→DEL', retail: '₹7,890', corp: '₹5,940', delta: '₹1,950' },
    { name: 'Mohan Verma',   airline: 'SpiceJet', route: 'HYD→DEL', retail: '₹6,750', corp: '₹5,120', delta: '₹1,630' },
    { name: 'Kavitha Rao',   airline: 'GoAir',    route: 'BLR→BOM', retail: '₹5,920', corp: '₹4,680', delta: '₹1,240' },
    { name: 'Suresh Pillai', airline: 'SpiceJet', route: 'MAA→DEL', retail: '₹5,480', corp: '₹4,350', delta: '₹1,130' },
  ],
}

// ─── Page 5.2 — Tab 3: Premium Class ─────────────────────────────────────────

const classMixMonths = lmMonths.map((month, i) => ({
  month,
  economy:    [12820,11940,13210,12640,12180,11860,11540,12140,12580,12040,12760,12420][i],
  business:   [62,58,71,65,60,55,59,63,68,64,70,66][i],
  first:      [2,1,3,2,1,2,1,2,2,1,3,2][i],
  premiumEco: [24,22,26,23,21,20,22,25,27,24,26,23][i],
}))

export const premiumClassData: PremiumClassTabData = {
  kpis: [
    { id: 'pc-business',     label: 'Business Class Trips',  value: '761',    sublabel: 'CLASS = BUSINESS' },
    { id: 'pc-first',        label: 'First Class Trips',     value: '22',     sublabel: 'CLASS = FIRST' },
    { id: 'pc-premium-eco',  label: 'Premium Economy',       value: '283',    sublabel: 'CLASS = PREMIUM ECONOMY' },
    { id: 'pc-spend',        label: 'Business Class Spend',  value: '₹8.94L', sublabel: 'Total business fare spend' },
    { id: 'pc-ratio',        label: 'Business vs Economy',   value: '2.3×',   sublabel: 'ATP ratio — business to economy' },
  ],
  classTrend: classMixMonths,
  byBU: [
    { name: 'ABC INTL PTE LTD',      value: 312 },
    { name: 'ABC TRANSFORMATION',    value: 248 },
    { name: 'ABC SERVICES LTD',      value: 142 },
    { name: 'ABC PAYMENT SOLUTIONS', value: 42  },
    { name: 'ABC MARKETING LTD',     value: 17  },
  ],
  byRoute: [
    { name: 'DEL → LHR', value: 148 }, { name: 'BOM → DXB', value: 134 },
    { name: 'DEL → SIN', value: 112 }, { name: 'BOM → LHR', value: 98  },
    { name: 'DEL → DXB', value: 87  }, { name: 'BOM → SIN', value: 72  },
    { name: 'DEL → BOM', value: 54  }, { name: 'HYD → DXB', value: 41  },
  ],
  byTraveller: [
    { name: 'Arjun Mehta',   bu: 'ABC INTL PTE LTD',      business: 18, first: 2, spend: '₹2.14L' },
    { name: 'Sunita Iyer',   bu: 'ABC TRANSFORMATION',    business: 14, first: 1, spend: '₹1.68L' },
    { name: 'Rajesh Gupta',  bu: 'ABC INTL PTE LTD',      business: 12, first: 0, spend: '₹1.44L' },
    { name: 'Priya Nambiar', bu: 'ABC SERVICES LTD',      business: 10, first: 1, spend: '₹1.32L' },
    { name: 'Vivek Shah',    bu: 'ABC TRANSFORMATION',    business: 9,  first: 0, spend: '₹1.08L' },
  ],
  atpComparison: [
    { route: 'DEL→LHR', economy: 28400, business: 74200 },
    { route: 'BOM→DXB', economy: 18600, business: 42800 },
    { route: 'DEL→SIN', economy: 21200, business: 51400 },
    { route: 'BOM→LHR', economy: 26800, business: 69400 },
    { route: 'DEL→DXB', economy: 17400, business: 39600 },
  ],
}

// ─── Page 5.2 — Tab 4: Off-Policy Hotel ──────────────────────────────────────

export const offPolicyHotelData: OffPolicyHotelTabData = {
  kpis: [
    { id: 'hotel-retail',   label: 'Retail Hotel Bookings', value: '2,637',  delta: 3.2,  sublabel: 'retail_corporate = Retail' },
    { id: 'hotel-spend',    label: 'Retail Hotel Spend',    value: '₹18.4L',              sublabel: 'Non-negotiated rate spend' },
    { id: 'hotel-pct',      label: 'Retail Rate %',         value: '35.5%',  delta: 1.4,  sublabel: '2,637 of 7,433 bookings' },
    { id: 'hotel-offline',  label: 'OFFLINE Bookings',      value: '5,546',               sublabel: '75% of all hotel bookings' },
  ],
  corpRetailTrend: lmMonths.map((month, i) => ({
    month,
    corp:   [410,380,445,415,395,372,358,388,412,402,418,408][i],
    retail: [198,186,214,202,192,178,171,185,198,194,204,195][i],
  })),
  byBU: [
    { name: 'ABC INTL PTE LTD',      value: 100 },
    { name: 'ABC TRANSFORMATION',    value: 38  },
    { name: 'ABC PAYMENT SOLUTIONS', value: 31  },
    { name: 'ABC SERVICES LTD',      value: 26  },
    { name: 'ABC MARKETING LTD',     value: 4   },
  ],
  byCity: [
    { name: 'Mumbai',    value: 584 }, { name: 'Delhi',     value: 512 },
    { name: 'Bangalore', value: 421 }, { name: 'Hyderabad', value: 318 },
    { name: 'Chennai',   value: 276 }, { name: 'Pune',      value: 214 },
    { name: 'Kolkata',   value: 187 }, { name: 'Ahmedabad', value: 125 },
  ],
  bookingModeTrend: lmMonths.map((month, i) => ({
    month,
    online:  [148,138,162,152,144,136,131,141,150,146,154,148][i],
    offline: [460,428,497,465,443,414,398,432,460,450,468,455][i],
  })),
  hotelTable: [
    { property: 'The Taj Mahal Palace', city: 'Mumbai',    retail: 84, corp: 142, retailPct: 37.2, arr: '₹18,400' },
    { property: 'ITC Maurya',           city: 'Delhi',     retail: 71, corp: 128, retailPct: 35.7, arr: '₹16,200' },
    { property: 'Leela Palace',         city: 'Bangalore', retail: 62, corp: 118, retailPct: 34.4, arr: '₹14,800' },
    { property: 'Hyatt Regency',        city: 'Hyderabad', retail: 54, corp: 104, retailPct: 34.2, arr: '₹12,400' },
    { property: 'Marriott',             city: 'Chennai',   retail: 48, corp: 96,  retailPct: 33.3, arr: '₹11,200' },
  ],
}

// ─── Aggregated Drilldown export ──────────────────────────────────────────────

export const violationDrilldownData: ViolationDrilldownData = {
  lastMinute:     lastMinuteData,
  nonPreferred:   nonPreferredData,
  premiumClass:   premiumClassData,
  offPolicyHotel: offPolicyHotelData,
}

// ─── Page 5.3 — Risk Matrix & Alerts ─────────────────────────────────────────

import type {
  RiskBubble, MandateAgentRow, ActionRow,
  FunctionComplianceRow, RiskMatrixData,
} from '@/types/compliance'

// Quadrant logic: X threshold = 75% violation, Y threshold = 15L spend at risk
// Critical    = top-right  (X ≥ 75, Y ≥ 15): high violation + high cost → ACT NOW
// Monitor     = top-left   (X < 75, Y ≥ 15): lower violation but high cost → watch spend
// Improve     = bottom-right(X ≥ 75, Y < 15): high violation but lower cost → fix behaviour
// Compliant   = bottom-left (X < 75, Y < 15): low on both → good standing
export const riskBubbles: RiskBubble[] = [
  {
    bu:           'ABC TRANSFORMATION',
    violationPct: 78.9,
    spendAtRisk:  28.4,
    tripVolume:   3806,
    topViolation: 'Last-Minute',
    quadrant:     'critical',        // top-right: X=78.9 ≥ 75, Y=28.4 ≥ 15
  },
  {
    bu:           'ABC SERVICES LTD',
    violationPct: 59.3,
    spendAtRisk:  64.2,
    tripVolume:   10891,
    topViolation: 'Last-Minute',
    quadrant:     'monitor-cost',    // top-left:  X=59.3 < 75, Y=64.2 ≥ 15
  },
  {
    bu:           'ABC PAYMENT SOLUTIONS',
    violationPct: 62.8,
    spendAtRisk:  18.6,
    tripVolume:   2488,
    topViolation: 'Non-Preferred',
    quadrant:     'monitor-cost',    // top-left:  X=62.8 < 75, Y=18.6 ≥ 15
  },
  {
    bu:           'ABC INTL PTE LTD',
    violationPct: 100,
    spendAtRisk:  8.24,
    tripVolume:   897,
    topViolation: 'Last-Minute',
    quadrant:     'improve-behaviour', // bottom-right: X=100 ≥ 75, Y=8.24 < 15
  },
  {
    bu:           'ABC MARKETING LTD',
    violationPct: 97,              // slight offset to prevent full overlap with INTL
    spendAtRisk:  1.48,
    tripVolume:   158,
    topViolation: 'Non-Preferred',
    quadrant:     'improve-behaviour', // bottom-right: X=97 ≥ 75, Y=1.48 < 15
  },
]

export const mandateAgents: MandateAgentRow[] = [
  { agent: 'DEMO TMC 3', bookings: 15545, spend: '₹84.2L', compliancePct: 35.1, refundRate: 16.8 },
  { agent: 'DEMO TMC 2', bookings: 1956,  spend: '₹10.6L', compliancePct: 31.4, refundRate: 18.2 },
  { agent: 'DEMO TMC 1', bookings: 739,   spend: '₹4.0L',  compliancePct: 28.7, refundRate: 22.1 },
]

export const actionBoard: ActionRow[] = [
  {
    priority: 1, priorityLevel: 'critical',
    bu: 'ABC TRANSFORMATION', issue: '78.9% violation — high volume + high spend at risk',
    tripsAffected: 3006, costImpact: '₹28.4L',
    action: 'Advance booking mandate (14-day minimum)',
    owner: 'BU Head',
  },
  {
    priority: 2, priorityLevel: 'high',
    bu: 'ABC SERVICES LTD', issue: 'Largest spend at risk — ₹64.2L from last-minute bookings',
    tripsAffected: 6455, costImpact: '₹64.2L',
    action: 'Enable self-booking tool with advance guardrails',
    owner: 'TMC + IT',
  },
  {
    priority: 3, priorityLevel: 'high',
    bu: 'ABC INTL PTE LTD', issue: '100% non-compliance — every trip violates policy',
    tripsAffected: 897, costImpact: '₹8.24L',
    action: 'Mandatory pre-trip approval gate',
    owner: 'Travel Manager',
  },
  {
    priority: 4, priorityLevel: 'medium',
    bu: 'ABC PAYMENT SOLUTIONS', issue: 'Non-preferred airline — 62.8% violation',
    tripsAffected: 1563, costImpact: '₹18.6L',
    action: 'Airline preference prompts in booking tool',
    owner: 'Travel Manager',
  },
  {
    priority: 5, priorityLevel: 'medium',
    bu: 'ABC MARKETING LTD', issue: '100% non-compliance — small BU, cultural issue',
    tripsAffected: 158, costImpact: '₹1.48L',
    action: 'Policy re-training + manager approval workflow',
    owner: 'HR + Travel',
  },
]

export const byBuFunction: FunctionComplianceRow[] = [
  { name: 'Sales',        compliancePct: 28.4, trips: 5842 },
  { name: 'Operations',   compliancePct: 31.7, trips: 4218 },
  { name: 'IT',           compliancePct: 38.2, trips: 3124 },
  { name: 'Finance',      compliancePct: 42.6, trips: 2876 },
  { name: 'HR',           compliancePct: 51.4, trips: 1284 },
  { name: 'Legal',        compliancePct: 56.8, trips: 896  },
]

export const bySubBuFunction: FunctionComplianceRow[] = [
  { name: 'Sales – Field',         compliancePct: 22.1, trips: 2841 },
  { name: 'Sales – Inside',        compliancePct: 34.8, trips: 3001 },
  { name: 'Ops – Delivery',        compliancePct: 28.4, trips: 2104 },
  { name: 'Ops – Support',         compliancePct: 37.2, trips: 2114 },
  { name: 'IT – Engineering',      compliancePct: 36.4, trips: 1842 },
  { name: 'IT – Infrastructure',   compliancePct: 41.8, trips: 1282 },
  { name: 'Finance – Controlling', compliancePct: 40.2, trips: 1448 },
  { name: 'Finance – FP&A',        compliancePct: 46.8, trips: 1428 },
]

export const riskMatrixData: RiskMatrixData = {
  riskBubbles,
  mandateAgents,
  actionBoard,
  byBuFunction,
  bySubBuFunction,
}
