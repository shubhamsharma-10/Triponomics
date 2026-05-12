// lib/utils/constants.ts
// Shared constants: chart colors, routes, nav items

import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard, Plane, Building2, CreditCard,
  ShieldCheck, FileText, Settings,
} from 'lucide-react'

export const CHART_COLORS = {
  primary:      '#1F4842',   // forest — main spend series
  secondary:    '#BCF49D',   // parrot — budget / comparison / positive
  tertiary:     '#5A7A6E',   // mid green — 3rd series
  quaternary:   '#9AE07A',   // bright hover — 4th series
  danger:       '#F87171',   // red — overspend / violations
  warning:      '#FBBF24',   // amber — caution
  grid:         '#DDE8D8',   // subtle chart gridlines
  tooltip:      '#1F4842',   // tooltip background
  tooltipText:  '#FFFFFF',
  priorYear:    '#C5D5D0',   // dashed overlay line
} as const

export const ROUTES = {
  auth: {
    login:          '/auth/login',
    register:       '/auth/register',
    forgotPassword: '/auth/forgot-password',
  },
  dashboard: {
    overview:       '/dashboard/overview',
    air: {
      spend:        '/dashboard/air/spend',
      routes:       '/dashboard/air/routes',
      booking:      '/dashboard/air/booking',
      suppliers:    '/dashboard/air/suppliers',
    },
    hotel: {
      spend:        '/dashboard/hotel/spend',
      properties:   '/dashboard/hotel/properties',
      geography:    '/dashboard/hotel/geography',
    },
    finance: {
      summary:      '/dashboard/finance/summary',
      refunds:      '/dashboard/finance/refunds',
      costCentre:   '/dashboard/finance/cost-centre',
    },
    compliance: {
      violations:  '/dashboard/compliance/violations',
      drilldown:   '/dashboard/compliance/drilldown',
      risk:        '/dashboard/compliance/risk',
    },
    reports:        '/dashboard/reports',
    settings:       '/dashboard/settings',
  },
} as const

// ─── Navigation items ──────────────────────────────────────────────────────────

export interface NavItem {
  id: string
  label: string
  href?: string
  icon: LucideIcon
  items?: NavItem[]
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview',         href: '/dashboard/overview', icon: LayoutDashboard },
  {
    id: 'air', label: 'Air Analytics', icon: Plane,
    items: [
      { id: 'air-spend',     label: 'Spend Overview',         href: '/dashboard/air/spend',     icon: Plane },
      { id: 'air-routes',    label: 'Route Intelligence',     href: '/dashboard/air/routes',    icon: Plane },
      { id: 'air-booking',   label: 'Traveller Intelligence', href: '/dashboard/air/booking',   icon: Plane },
      { id: 'air-suppliers', label: 'Airline & Supplier',     href: '/dashboard/air/suppliers', icon: Plane },
    ],
  },
  {
    id: 'hotel', label: 'Hotel Analytics', icon: Building2,
    items: [
      { id: 'hotel-spend',      label: 'Spend Overview', href: '/dashboard/hotel/spend',      icon: Building2 },
      { id: 'hotel-properties', label: 'Properties',     href: '/dashboard/hotel/properties', icon: Building2 },
      { id: 'hotel-geography',  label: 'Geography',      href: '/dashboard/hotel/geography',  icon: Building2 },
    ],
  },
  {
    id: 'finance', label: 'Finance & Refunds', icon: CreditCard,
    items: [
      { id: 'finance-summary',     label: 'Summary',     href: '/dashboard/finance/summary',     icon: CreditCard },
      { id: 'finance-refunds',     label: 'Refunds',     href: '/dashboard/finance/refunds',     icon: CreditCard },
      { id: 'finance-cost-centre', label: 'Cost Centre', href: '/dashboard/finance/cost-centre', icon: CreditCard },
    ],
  },
  {
    id: 'compliance', label: 'Compliance & Risk', icon: ShieldCheck,
    items: [
      { id: 'compliance-violations', label: 'Overview',           href: '/dashboard/compliance/violations', icon: ShieldCheck },
      { id: 'compliance-drilldown',  label: 'Violation Drilldown', href: '/dashboard/compliance/drilldown',  icon: ShieldCheck },
      { id: 'compliance-risk',       label: 'Risk Matrix',         href: '/dashboard/compliance/risk',       icon: ShieldCheck },
    ],
  },
  { id: 'reports',  label: 'Reports',  href: '/dashboard/reports',  icon: FileText  },
  { id: 'settings', label: 'Settings', href: '/dashboard/settings', icon: Settings  },
]
