// lib/mock/compliance.mock.ts
// Compliance & Risk mock data — Pages 5.1 / 5.2 / 5.3
// Based on Demo_Data.xlsx: 18,240 air trips (ORIGINAL+REISSUE)
// Compliance: 6,230 (34.2%) · Non-compliant: 12,010 (65.8%)

import { CHART_COLORS } from '@/lib/utils/constants'
import type {
  ComplianceKPI,
  ComplianceTrendPoint,
  ViolationSegment,
  BUComplianceRow,
  SegmentCompliancePoint,
  APBucketData,
  ComplianceOverviewData,
} from '@/types/compliance'

// ─── Section A — KPIs ─────────────────────────────────────────────────────────

export const complianceKPIs: ComplianceKPI[] = [
  {
    id:       'overall-compliance',
    label:    'Overall Compliance %',
    value:    '34.2%',
    raw:      34.2,
    delta:    -2.1,
    severity: 'red',
    sublabel: '6,230 of 18,240 trips',
  },
  {
    id:       'non-compliant-trips',
    label:    'Non-Compliant Trips',
    value:    '12,010',
    raw:      12010,
    severity: 'red',
    sublabel: '65.8% of all trips',
  },
  {
    id:       'cost-non-compliance',
    label:    'Cost of Non-Compliance',
    value:    '₹8.42L',
    raw:      842000,
    severity: 'amber',
    sublabel: 'Excess spend vs policy fares',
  },
  {
    id:       'high-risk-bus',
    label:    "High-Risk BU's",
    value:    '3',
    raw:      3,
    severity: 'red',
    sublabel: '3 BUs below 60% compliance',
  },
  {
    id:       'policy-trend',
    label:    'Policy Improving?',
    value:    '↓ 2.1%',
    raw:      -2.1,
    delta:    -2.1,
    severity: 'red',
    sublabel: 'vs prior period',
  },
]

// ─── Section B — Compliance Trend (Jan–Dec 2023) ──────────────────────────────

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
// Note: counts per violation type (a trip can have multiple violations)

export const violationSegments: ViolationSegment[] = [
  { key: 'on-policy',    label: 'On-Policy',            count: 6230,  pct: 34.2, color: CHART_COLORS.primary   },
  { key: 'last-minute',  label: 'Last-Minute (0–3d)',   count: 6202,  pct: 34.0, color: CHART_COLORS.danger    },
  { key: 'non-preferred',label: 'Non-Preferred Airline', count: 3792,  pct: 20.8, color: CHART_COLORS.warning   },
  { key: 'premium-class',label: 'Premium Class',         count: 783,   pct: 4.3,  color: CHART_COLORS.tertiary  },
  { key: 'hotel-retail', label: 'Off-Policy Hotel',      count: 2637,  pct: 14.5, color: CHART_COLORS.quaternary },
]

// ─── Section D Left — BU Traffic Light Table ──────────────────────────────────

export const buComplianceTable: BUComplianceRow[] = [
  { bu: 'ABC INTL PTE LTD',        totalTrips: 897,  compliant: 0,    compliancePct: 0,    risk: 'critical', topViolation: 'Last-Minute',       trend: 'flat' },
  { bu: 'ABC MARKETING LTD',       totalTrips: 158,  compliant: 0,    compliancePct: 0,    risk: 'critical', topViolation: 'Non-Preferred',      trend: 'down' },
  { bu: 'ABC TRANSFORMATION',      totalTrips: 3806, compliant: 801,  compliancePct: 21.1, risk: 'high',     topViolation: 'Last-Minute',        trend: 'down' },
  { bu: 'ABC PAYMENT SOLUTIONS',   totalTrips: 2488, compliant: 925,  compliancePct: 37.2, risk: 'medium',   topViolation: 'Non-Preferred',      trend: 'up'   },
  { bu: 'ABC SERVICES LTD',        totalTrips: 10891,compliant: 4504, compliancePct: 40.7, risk: 'medium',   topViolation: 'Last-Minute',        trend: 'flat' },
]

// ─── Section D Right — Segment (DOM vs INT) Compliance ───────────────────────

export const segmentCompliance = {
  domPct:  38.5,
  intlPct: 22.8,
  monthly: [
    { month: "Jan '23", dom: 40.2, intl: 24.8 },
    { month: "Feb '23", dom: 38.7, intl: 23.4 },
    { month: "Mar '23", dom: 41.1, intl: 25.6 },
    { month: "Apr '23", dom: 39.4, intl: 24.1 },
    { month: "May '23", dom: 37.8, intl: 23.0 },
    { month: "Jun '23", dom: 36.5, intl: 21.9 },
    { month: "Jul '23", dom: 35.9, intl: 21.2 },
    { month: "Aug '23", dom: 37.2, intl: 22.4 },
    { month: "Sep '23", dom: 38.5, intl: 22.8 },
    { month: "Oct '23", dom: 37.1, intl: 21.6 },
    { month: "Nov '23", dom: 38.8, intl: 23.1 },
    { month: "Dec '23", dom: 38.5, intl: 22.8 },
  ] as SegmentCompliancePoint[],
}

// ─── Section E — Advance Purchase Distribution ────────────────────────────────
// Real counts from spec: 0d:1,301 | 1-3d:4,901 | 4-7d:4,980 | 8-14d:4,033 | 15+:3,025

export const apDistribution = {
  buckets: [
    { bucket: '0 days',   count: 1301, isPolicy: false },
    { bucket: '1–3 days', count: 4901, isPolicy: false },
    { bucket: '4–7 days', count: 4980, isPolicy: false },
    { bucket: '8–14 days',count: 4033, isPolicy: true  },
    { bucket: '15+ days', count: 3025, isPolicy: true  },
  ] as APBucketData[],
  policyThreshold:    7,
  avgDays:            6.4,
  belowThresholdPct:  34.0,   // % booked within 0-3 days
}

// ─── Aggregated export ────────────────────────────────────────────────────────

export const complianceOverviewData: ComplianceOverviewData = {
  kpis:       complianceKPIs,
  trend:      complianceTrend,
  violations: violationSegments,
  buTable:    buComplianceTable,
  segmentCards: segmentCompliance,
  apDistribution,
}
