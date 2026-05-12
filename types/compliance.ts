// types/compliance.ts — Compliance & Risk domain types (Pages 5.1 / 5.2 / 5.3)

// ─── Page 5.1 — Compliance Overview ──────────────────────────────────────────

export interface ComplianceKPI {
  id:        string
  label:     string
  value:     string
  raw:       number
  delta?:    number        // MoM % change
  severity:  'normal' | 'amber' | 'red' | 'green'
  sublabel?: string
}

export interface ComplianceTrendPoint {
  month:      string
  overall:    number   // %
  air:        number   // %
  hotel:      number   // %
}

export interface ViolationSegment {
  key:    string
  label:  string
  count:  number
  pct:    number      // % of total trips
  color:  string      // CHART_COLORS key ref stored as hex value from mock
}

export interface BUComplianceRow {
  bu:           string
  totalTrips:   number
  compliant:    number
  compliancePct: number   // %
  risk:         'critical' | 'high' | 'medium' | 'low'
  topViolation: string
  trend:        'up' | 'down' | 'flat'
}

export interface SegmentCompliancePoint {
  month:   string
  dom:     number   // %
  intl:    number   // %
}

export interface APBucketData {
  bucket:   string
  count:    number
  isPolicy: boolean
}

export interface ComplianceOverviewData {
  kpis:            ComplianceKPI[]
  trend:           ComplianceTrendPoint[]
  violations:      ViolationSegment[]
  buTable:         BUComplianceRow[]
  segmentCards: {
    domPct:     number
    intlPct:    number
    monthly:    SegmentCompliancePoint[]
  }
  apDistribution: {
    buckets:          APBucketData[]
    policyThreshold:  number
    avgDays:          number
    belowThresholdPct: number
  }
}
