// lib/mock/hotel.mock.ts
// Hotel Analytics mock data — Pages 3.1 / 3.2 / 3.3
// Based on Demo_Data.xlsx hotel sheet: 7,433 records
// PHASE 1: mock · PHASE 2: swap to hotelApi.get*()

import type {
  KPICardData,
  HotelMonthlyPoint,
  HotelBUItem,
  HotelBookingModeSummary,
  HotelStarItem,
  CorpRetailPoint,
  APBucket,
  HotelPaymentItem,
  HotelBookingTermItem,
  // Page 3.2
  HotelChainVolumeItem,
  HotelChainARRItem,
  HotelStarDeepItem,
  HotelPropertyRow,
  HotelSubChainItem,
  HotelAccomTypeItem,
  HotelARRScatterPoint,
} from '@/types/analytics'

// ═══════════════════════════════════════════════════════════════════════════════
// §Page 3.1 — Spend Overview
// Real: 7,433 bookings | ₹35.47L total | 28,613 nights | ARR ₹124/night
//       DOM: 5,965 (80%) | INT: 1,468 (20%) | Online: 25% | Corp: 65%
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Section A — KPI Row (6 cards) ───────────────────────────────────────────

export const hotelSpendKPIs: KPICardData[] = [
  {
    id:         'total-hotel-spend',
    label:      'Total Hotel Spend',
    value:      '₹35.47L',
    delta:      +8.2,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel:   '7,433 bookings · 28,613 nights',
  },
  {
    id:       'total-nights',
    label:    'Total Nights',
    value:    '28,613',
    delta:    +5.4,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel: 'Avg 3.9 nights/booking',
  },
  {
    id:       'avg-arr',
    label:    'Avg Room Rate (ARR)',
    value:    '₹124/night',
    delta:    +2.8,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel: 'Spend ÷ nights',
  },
  {
    id:       'total-bookings',
    label:    'Total Bookings',
    value:    '7,433',
    delta:    +6.1,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel: '12 months rolling',
  },
  {
    id:       'domestic-spend',
    label:    'Domestic Spend',
    value:    '₹22.36L',
    sublabel: '63% of total · 5,965 bookings',
    deltaType: 'share',
    delta:    63,
    deltaLabel: 'of total',
  },
  {
    id:       'intl-spend',
    label:    'International Spend',
    value:    '₹13.11L',
    sublabel: '37% of total · 1,468 bookings',
    deltaType: 'share',
    delta:    37,
    deltaLabel: 'of total',
  },
]

// ─── Section B — Monthly Spend + Nights Trend ────────────────────────────────

export const hotelMonthlyTrend: HotelMonthlyPoint[] = [
  { month: "Jan '23", domestic: 1.62, international: 0.80, nights: 1920, priorYear: 2.21 },
  { month: "Feb '23", domestic: 1.48, international: 0.74, nights: 1740, priorYear: 2.04 },
  { month: "Mar '23", domestic: 1.80, international: 0.98, nights: 2180, priorYear: 2.56 },
  { month: "Apr '23", domestic: 1.74, international: 0.92, nights: 2060, priorYear: 2.48 },
  { month: "May '23", domestic: 1.68, international: 0.86, nights: 1980, priorYear: 2.38 },
  { month: "Jun '23", domestic: 1.56, international: 0.78, nights: 1840, priorYear: 2.18 },
  { month: "Jul '23", domestic: 1.70, international: 0.88, nights: 2020, priorYear: 2.36 },
  { month: "Aug '23", domestic: 1.64, international: 0.82, nights: 1960, priorYear: 2.28 },
  { month: "Sep '23", domestic: 1.88, international: 1.02, nights: 2240, priorYear: 2.64 },
  { month: "Oct '23", domestic: 1.98, international: 1.12, nights: 2380, priorYear: 2.82 },
  { month: "Nov '23", domestic: 1.92, international: 1.08, nights: 2320, priorYear: 2.74 },
  { month: "Dec '23", domestic: 2.36, international: 1.20, nights: 2970, priorYear: 3.24 },
]

// ─── Section C Left — Spend by Business Unit ─────────────────────────────────

export const hotelByBU: HotelBUItem[] = [
  { name: 'ABC Services Ltd',     spend: 18.42, bookings: 5575, corpPct: 68 },
  { name: 'ABC Transformation',   spend:  7.28, bookings:  985, corpPct: 71 },
  { name: 'ABC International',    spend:  5.62, bookings:  635, corpPct: 62 },
  { name: 'ABC Payment',          spend:  2.14, bookings:  238, corpPct: 58 },
]

// ─── Section C Right — Booking Mode ──────────────────────────────────────────

export const hotelBookingMode: HotelBookingModeSummary = {
  onlineCount:  1887,
  offlineCount: 5546,
  onlinePct:    25,
  offlinePct:   75,
  trend: [
    { month: "Jan '23", online: 128, offline: 462 },
    { month: "Feb '23", online: 134, offline: 438 },
    { month: "Mar '23", online: 148, offline: 492 },
    { month: "Apr '23", online: 152, offline: 476 },
    { month: "May '23", online: 158, offline: 466 },
    { month: "Jun '23", online: 162, offline: 448 },
    { month: "Jul '23", online: 170, offline: 458 },
    { month: "Aug '23", online: 168, offline: 452 },
    { month: "Sep '23", online: 178, offline: 482 },
    { month: "Oct '23", online: 186, offline: 504 },
    { month: "Nov '23", online: 192, offline: 498 },
    { month: "Dec '23", online: 211, offline: 570 },
  ],
}

// ─── Section D Left — Star Category Treemap ──────────────────────────────────

export const hotelStarCategory: HotelStarItem[] = [
  { name: '5 Star',     bookings: 2986, spend: 16.82, spendPct: 47, nights: 12140 },
  { name: '4 Star',     bookings: 2896, spend: 12.64, spendPct: 36, nights: 10880 },
  { name: '3 Star',     bookings: 1242, spend:  4.96, spendPct: 14, nights:  4480 },
  { name: 'Guest House', bookings:  309, spend:  1.05, spendPct:  3, nights:  1113 },
]

// ─── Section D Right — Corp vs Retail Monthly Trend ──────────────────────────
// Reuses CorpRetailPoint (corp/retail spend ₹L per month)

export const hotelCorpRetail: CorpRetailPoint[] = [
  { month: "Jan '23", corp: 1.64, retail: 0.78 },
  { month: "Feb '23", corp: 1.50, retail: 0.72 },
  { month: "Mar '23", corp: 1.82, retail: 0.96 },
  { month: "Apr '23", corp: 1.76, retail: 0.90 },
  { month: "May '23", corp: 1.70, retail: 0.84 },
  { month: "Jun '23", corp: 1.58, retail: 0.76 },
  { month: "Jul '23", corp: 1.72, retail: 0.86 },
  { month: "Aug '23", corp: 1.66, retail: 0.80 },
  { month: "Sep '23", corp: 1.90, retail: 1.00 },
  { month: "Oct '23", corp: 2.02, retail: 1.08 },
  { month: "Nov '23", corp: 1.96, retail: 1.04 },
  { month: "Dec '23", corp: 2.42, retail: 1.14 },
]

// ─── Section E Left — Advance Purchase Histogram ─────────────────────────────
// Reuses APBucket shape (bucket/count/isPolicy)
// 7,305/7,433 records have adv_purchase · Avg 8.2 days · Policy threshold: 7 days

export const HOTEL_AP_POLICY_DAYS = 7
export const HOTEL_AP_AVG_DAYS    = 8.2

export const hotelAPBuckets: APBucket[] = [
  { bucket: 'Same-day',  count: 1240, isPolicy: false },
  { bucket: '1–3 days',  count: 2180, isPolicy: false },
  { bucket: '4–7 days',  count: 1860, isPolicy: false },
  { bucket: '8–14 days', count: 1420, isPolicy: true  },
  { bucket: '15–21',     count:  680, isPolicy: true  },
  { bucket: '22–30',     count:  540, isPolicy: true  },
  { bucket: '30+ days',  count:  385, isPolicy: true  },
]

// ─── Section E Right — Payment Mode + Booking Term ───────────────────────────

export const hotelPaymentMode: HotelPaymentItem[] = [
  { name: 'Direct Bill',   count: 4180 },
  { name: 'Corporate Card', count: 1840 },
  { name: 'Personal Card',  count:  980 },
  { name: 'Other',          count:  433 },
]

export const hotelBookingTerm: HotelBookingTermItem[] = [
  { name: 'Refundable',     count: 4860 },
  { name: 'Non-Refundable', count: 1942 },
  { name: 'N/A',            count:  631 },
]

// ═══════════════════════════════════════════════════════════════════════════════
// §Page 3.2 — Property Intelligence
// Real: Marriott 1,596 · Accor 1,267 · IHCL 679 · Standalone 652 · Hilton 472
//       Luxury (4★+5★) = 79% | Avg advance = 8.2 days | Unique properties: 84
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Section A — KPI Row (5 cards) ───────────────────────────────────────────

export const hotelPropertyKPIs: KPICardData[] = [
  {
    id:       'top-chain',
    label:    'Top Hotel Chain',
    value:    'Marriott',
    sublabel: '1,596 bookings · 21% of volume',
  },
  {
    id:       'top-property',
    label:    'Top Property',
    value:    'JW Marriott Mumbai',
    sublabel: '318 bookings · ₹4.2L spend',
  },
  {
    id:       'unique-properties',
    label:    'Unique Properties',
    value:    '84',
    sublabel: 'Across 8 countries',
  },
  {
    id:       'luxury-pct',
    label:    'Luxury % (4★+5★)',
    value:    '79%',
    delta:    +2,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel: '5,882 of 7,433 bookings',
  },
  {
    id:       'avg-advance',
    label:    'Avg Booking Advance',
    value:    '8.2 days',
    delta:    +0.8,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
    sublabel: '7,305/7,433 records filled',
  },
]

// ─── Section B — Hotel Chain Ranking ─────────────────────────────────────────

export const hotelChainVolume: HotelChainVolumeItem[] = [
  { name: 'Marriott',    bookings: 1596, spendL: 9.84, corpPct: 72 },
  { name: 'Accor',       bookings: 1267, spendL: 6.42, corpPct: 68 },
  { name: 'IHCL',        bookings:  679, spendL: 4.18, corpPct: 71 },
  { name: 'Standalone',  bookings:  652, spendL: 2.86, corpPct: 54 },
  { name: 'Hilton',      bookings:  472, spendL: 3.62, corpPct: 74 },
  { name: 'Lemon Tree',  bookings:  351, spendL: 1.48, corpPct: 63 },
  { name: 'Z Bliss',     bookings:  327, spendL: 1.12, corpPct: 58 },
  { name: 'IHG',         bookings:  315, spendL: 2.24, corpPct: 70 },
  { name: 'Radisson',    bookings:  216, spendL: 1.36, corpPct: 66 },
  { name: 'Hyatt',       bookings:  203, spendL: 2.08, corpPct: 78 },
]

export const hotelChainARR: HotelChainARRItem[] = [
  { name: 'Hyatt',       arr: 182, nights: 1140 },
  { name: 'Hilton',      arr: 168, nights: 2160 },
  { name: 'Marriott',    arr: 142, nights: 6920 },
  { name: 'IHG',         arr: 136, nights: 1648 },
  { name: 'IHCL',        arr: 128, nights: 3268 },
  { name: 'Accor',       arr: 112, nights: 5728 },
  { name: 'Radisson',    arr: 108, nights: 1260 },
  { name: 'Lemon Tree',  arr:  86, nights: 1724 },
  { name: 'Z Bliss',     arr:  72, nights: 1556 },
  { name: 'Standalone',  arr:  68, nights: 4214 },
]

// ─── Section C — Star Category Deep-Dive ─────────────────────────────────────

export const hotelStarDeep: HotelStarDeepItem[] = [
  { name: '5 Star',      bookings: 2986, nights: 12140, spendL: 16.82, arr: 138 },
  { name: '4 Star',      bookings: 2896, nights: 10880, spendL: 12.64, arr: 116 },
  { name: '3 Star',      bookings: 1242, nights:  4480, spendL:  4.96, arr:  88 },
  { name: 'Guest House', bookings:  309, nights:  1113, spendL:  1.05, arr:  48 },
]

// ─── Section D — Property Detail Table (top 15) ──────────────────────────────

export const hotelProperties: HotelPropertyRow[] = [
  { name: 'JW Marriott Mumbai',         chain: 'Marriott',   subChain: 'JW Marriott', city: 'Mumbai',    country: 'India',  star: '5 Star',     bookings: 318, nights: 1272, spendL: 4.22, arr: 332, corpPct: 82, avgAdvanceDays:  9.2 },
  { name: 'Taj Mahal Palace',           chain: 'IHCL',       subChain: 'Taj Hotels',  city: 'Mumbai',    country: 'India',  star: '5 Star',     bookings: 286, nights: 1144, spendL: 3.96, arr: 346, corpPct: 78, avgAdvanceDays: 10.4 },
  { name: 'Marriott Pune',              chain: 'Marriott',   subChain: 'Marriott',    city: 'Pune',      country: 'India',  star: '5 Star',     bookings: 248, nights:  992, spendL: 2.84, arr: 286, corpPct: 74, avgAdvanceDays:  8.6 },
  { name: 'Ibis Mumbai',                chain: 'Accor',      subChain: 'Ibis',        city: 'Mumbai',    country: 'India',  star: '3 Star',     bookings: 242, nights:  968, spendL: 1.42, arr: 147, corpPct: 62, avgAdvanceDays:  5.8 },
  { name: 'Novotel Chennai',            chain: 'Accor',      subChain: 'Novotel',     city: 'Chennai',   country: 'India',  star: '4 Star',     bookings: 228, nights:  912, spendL: 1.84, arr: 202, corpPct: 69, avgAdvanceDays:  7.2 },
  { name: 'Hilton London Tower',        chain: 'Hilton',     subChain: 'Hilton',      city: 'London',    country: 'UK',     star: '5 Star',     bookings: 186, nights:  744, spendL: 3.62, arr: 487, corpPct: 84, avgAdvanceDays: 14.8 },
  { name: 'Lemon Tree Bengaluru',       chain: 'Lemon Tree', subChain: 'Lemon Tree',  city: 'Bengaluru', country: 'India',  star: '4 Star',     bookings: 178, nights:  712, spendL: 0.98, arr: 138, corpPct: 61, avgAdvanceDays:  6.4 },
  { name: 'Holiday Inn Dubai',          chain: 'IHG',        subChain: 'Holiday Inn', city: 'Dubai',     country: 'UAE',    star: '4 Star',     bookings: 162, nights:  648, spendL: 1.84, arr: 284, corpPct: 72, avgAdvanceDays: 11.2 },
  { name: 'Radisson Hyderabad',         chain: 'Radisson',   subChain: 'Radisson',    city: 'Hyderabad', country: 'India',  star: '4 Star',     bookings: 148, nights:  592, spendL: 1.06, arr: 179, corpPct: 66, avgAdvanceDays:  7.6 },
  { name: 'Park Hyatt Chennai',         chain: 'Hyatt',      subChain: 'Park Hyatt',  city: 'Chennai',   country: 'India',  star: '5 Star',     bookings: 142, nights:  568, spendL: 2.08, arr: 366, corpPct: 80, avgAdvanceDays:  9.8 },
  { name: 'Westin Mumbai',              chain: 'Marriott',   subChain: 'Westin',      city: 'Mumbai',    country: 'India',  star: '5 Star',     bookings: 136, nights:  544, spendL: 1.74, arr: 320, corpPct: 76, avgAdvanceDays:  8.8 },
  { name: 'Z Bliss Guesthouse Pune',    chain: 'Z Bliss',    subChain: 'Z Bliss',     city: 'Pune',      country: 'India',  star: 'Guest House', bookings: 128, nights:  512, spendL: 0.42, arr:  82, corpPct: 52, avgAdvanceDays:  3.4 },
  { name: 'Sheraton Grand Bengaluru',   chain: 'Marriott',   subChain: 'Sheraton',    city: 'Bengaluru', country: 'India',  star: '5 Star',     bookings: 122, nights:  488, spendL: 1.56, arr: 320, corpPct: 74, avgAdvanceDays:  9.2 },
  { name: 'Novotel Singapore Clarke',   chain: 'Accor',      subChain: 'Novotel',     city: 'Singapore', country: 'Singapore', star: '4 Star', bookings: 116, nights:  464, spendL: 1.68, arr: 362, corpPct: 78, avgAdvanceDays: 12.4 },
  { name: 'Le Méridien Delhi',          chain: 'Marriott',   subChain: 'Le Méridien', city: 'Delhi',     country: 'India',  star: '5 Star',     bookings: 108, nights:  432, spendL: 1.42, arr: 329, corpPct: 72, avgAdvanceDays:  8.6 },
]

// ─── Section E — Sub-chain Breakdown ─────────────────────────────────────────

export const hotelSubChains: HotelSubChainItem[] = [
  { name: 'Ibis',        bookings: 624, spendL: 2.84 },
  { name: 'Novotel',     bookings: 486, spendL: 3.12 },
  { name: 'JW Marriott', bookings: 412, spendL: 5.68 },
  { name: 'Taj Hotels',  bookings: 386, spendL: 4.82 },
  { name: 'Westin',      bookings: 298, spendL: 2.96 },
  { name: 'Sheraton',    bookings: 268, spendL: 2.42 },
  { name: 'Le Méridien', bookings: 224, spendL: 2.18 },
  { name: 'Park Hyatt',  bookings: 203, spendL: 2.08 },
  { name: 'Holiday Inn', bookings: 196, spendL: 1.62 },
  { name: 'Lemon Tree',  bookings: 351, spendL: 1.48 },
]

// ─── Section E — Accommodation Type ──────────────────────────────────────────

export const hotelAccomTypes: HotelAccomTypeItem[] = [
  { name: 'Hotel',               bookings: 6640, spendL: 31.84 },
  { name: 'Serviced Apartment',  bookings:  484, spendL:  2.48 },
  { name: 'Guest House',         bookings:  309, spendL:  1.05 },
]

// ─── Section F — ARR vs Advance Purchase Scatter (sample 60 points) ──────────

export const hotelARRScatter: HotelARRScatterPoint[] = [
  { advanceDays:  0, arr: 328, isCorporate: false, city: 'Mumbai'    },
  { advanceDays:  0, arr: 286, isCorporate: false, city: 'Chennai'   },
  { advanceDays:  1, arr: 312, isCorporate: false, city: 'Delhi'     },
  { advanceDays:  1, arr: 268, isCorporate: false, city: 'Bengaluru' },
  { advanceDays:  2, arr: 296, isCorporate: true,  city: 'Mumbai'    },
  { advanceDays:  2, arr: 244, isCorporate: false, city: 'Pune'      },
  { advanceDays:  3, arr: 278, isCorporate: true,  city: 'Mumbai'    },
  { advanceDays:  3, arr: 224, isCorporate: false, city: 'Chennai'   },
  { advanceDays:  4, arr: 258, isCorporate: true,  city: 'Delhi'     },
  { advanceDays:  4, arr: 218, isCorporate: true,  city: 'Bengaluru' },
  { advanceDays:  5, arr: 242, isCorporate: true,  city: 'Pune'      },
  { advanceDays:  5, arr: 198, isCorporate: false, city: 'Hyderabad' },
  { advanceDays:  6, arr: 228, isCorporate: true,  city: 'Mumbai'    },
  { advanceDays:  6, arr: 188, isCorporate: true,  city: 'Chennai'   },
  { advanceDays:  7, arr: 214, isCorporate: true,  city: 'Delhi'     },
  { advanceDays:  7, arr: 178, isCorporate: true,  city: 'Bengaluru' },
  { advanceDays:  8, arr: 204, isCorporate: true,  city: 'Pune'      },
  { advanceDays:  8, arr: 172, isCorporate: true,  city: 'Mumbai'    },
  { advanceDays:  9, arr: 194, isCorporate: true,  city: 'London'    },
  { advanceDays:  9, arr: 462, isCorporate: true,  city: 'London'    },
  { advanceDays: 10, arr: 188, isCorporate: true,  city: 'Chennai'   },
  { advanceDays: 10, arr: 164, isCorporate: true,  city: 'Delhi'     },
  { advanceDays: 12, arr: 178, isCorporate: true,  city: 'Bengaluru' },
  { advanceDays: 12, arr: 158, isCorporate: true,  city: 'Mumbai'    },
  { advanceDays: 14, arr: 396, isCorporate: true,  city: 'Dubai'     },
  { advanceDays: 14, arr: 168, isCorporate: true,  city: 'Pune'      },
  { advanceDays: 14, arr: 148, isCorporate: true,  city: 'Chennai'   },
  { advanceDays: 16, arr: 162, isCorporate: true,  city: 'Hyderabad' },
  { advanceDays: 18, arr: 154, isCorporate: true,  city: 'Mumbai'    },
  { advanceDays: 20, arr: 148, isCorporate: true,  city: 'Delhi'     },
  { advanceDays: 21, arr: 384, isCorporate: true,  city: 'Singapore' },
  { advanceDays: 21, arr: 142, isCorporate: true,  city: 'Bengaluru' },
  { advanceDays: 24, arr: 136, isCorporate: true,  city: 'Pune'      },
  { advanceDays: 28, arr: 132, isCorporate: true,  city: 'Chennai'   },
  { advanceDays: 30, arr: 128, isCorporate: true,  city: 'Mumbai'    },
  { advanceDays: 35, arr: 122, isCorporate: true,  city: 'Delhi'     },
]
