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
  // Page 3.3
  HotelCountryMapItem,
  HotelCityBubble,
  HotelRegionRow,
  HotelCountryARRItem,
  HotelRegionSpendItem,
  HotelCityTableRow,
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

// ═══════════════════════════════════════════════════════════════════════════════
// §Page 3.3 — Geography Intelligence
// Countries: India 5,034 · USA 850 · UK 239 · China 109 · UAE 98
//            France 93 · Germany 90 · Singapore 83 · Others ~37
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Section A — KPI Row (4 cards) ───────────────────────────────────────────

export const hotelGeoKPIs: KPICardData[] = [
  {
    id:      'countries-covered',
    label:   'Countries Covered',
    value:   '8',
    sublabel: 'India · UK · UAE · USA · Singapore · China · France · Germany',
  },
  {
    id:      'cities-covered',
    label:   'Cities Covered',
    value:   '24',
    sublabel: 'Mumbai, Pune, Chennai, London, Dubai…',
  },
  {
    id:      'top-country-spend',
    label:   'Top Country (Spend)',
    value:   'India',
    sublabel: '₹22.36L · 5,034 bookings · 68%',
  },
  {
    id:       'highest-arr-country',
    label:    'Highest ARR Country',
    value:    'United Kingdom',
    sublabel: '₹487/night avg · 186 bookings',
    delta:    +3.2,
    deltaLabel: 'vs prior period',
    deltaType:  'percent',
  },
]

// ─── Section B — Country Choropleth Data ─────────────────────────────────────

export const hotelCountryMap: HotelCountryMapItem[] = [
  { country: 'IND', countryName: 'India',        bookings: 5034, nights: 20420, spendL: 22.36, arr:  92, corpPct: 68 },
  { country: 'USA', countryName: 'United States', bookings:  850, nights:  2890, spendL:  5.84, arr: 202, corpPct: 74 },
  { country: 'GBR', countryName: 'United Kingdom',bookings:  239, nights:   892, spendL:  4.34, arr: 487, corpPct: 82 },
  { country: 'CHN', countryName: 'China',         bookings:  109, nights:   408, spendL:  1.12, arr: 274, corpPct: 70 },
  { country: 'ARE', countryName: 'UAE',            bookings:   98, nights:   388, spendL:  1.64, arr: 423, corpPct: 72 },
  { country: 'FRA', countryName: 'France',         bookings:   93, nights:   368, spendL:  1.48, arr: 402, corpPct: 76 },
  { country: 'DEU', countryName: 'Germany',        bookings:   90, nights:   356, spendL:  1.24, arr: 348, corpPct: 78 },
  { country: 'SGP', countryName: 'Singapore',      bookings:   83, nights:   312, spendL:  1.12, arr: 359, corpPct: 78 },
]

// ─── Section B — City Bubble Overlays ────────────────────────────────────────

export const hotelCityBubbles: HotelCityBubble[] = [
  { city: 'Mumbai',    country: 'India',         lat:  19.076,  lng:  72.877, bookings: 1673, spendL: 8.42, topChain: 'Marriott'   },
  { city: 'Pune',      country: 'India',         lat:  18.520,  lng:  73.856, bookings:  812, spendL: 3.24, topChain: 'Marriott'   },
  { city: 'Chennai',   country: 'India',         lat:  13.082,  lng:  80.270, bookings:  641, spendL: 2.86, topChain: 'Accor'      },
  { city: 'Bengaluru', country: 'India',         lat:  12.971,  lng:  77.594, bookings:  611, spendL: 2.64, topChain: 'Marriott'   },
  { city: 'Delhi',     country: 'India',         lat:  28.613,  lng:  77.209, bookings:  482, spendL: 2.18, topChain: 'IHCL'       },
  { city: 'Hyderabad', country: 'India',         lat:  17.385,  lng:  78.486, bookings:  224, spendL: 0.96, topChain: 'Radisson'   },
  { city: 'London',    country: 'United Kingdom',lat:  51.507,  lng:  -0.127, bookings:  188, spendL: 3.62, topChain: 'Hilton'     },
  { city: 'Dubai',     country: 'UAE',           lat:  25.204,  lng:  55.270, bookings:   86, spendL: 1.84, topChain: 'IHG'        },
  { city: 'Singapore', country: 'Singapore',     lat:   1.352,  lng: 103.819, bookings:   84, spendL: 1.12, topChain: 'Accor'      },
  { city: 'New York',  country: 'United States', lat:  40.712,  lng: -74.005, bookings:  420, spendL: 2.86, topChain: 'Marriott'   },
  { city: 'Paris',     country: 'France',        lat:  48.856,  lng:   2.352, bookings:   93, spendL: 1.48, topChain: 'Accor'      },
  { city: 'Frankfurt', country: 'Germany',       lat:  50.110,  lng:   8.682, bookings:   90, spendL: 1.24, topChain: 'Marriott'   },
  { city: 'Shanghai',  country: 'China',         lat:  31.230,  lng: 121.473, bookings:   64, spendL: 0.68, topChain: 'Marriott'   },
  { city: 'Beijing',   country: 'China',         lat:  39.904,  lng: 116.407, bookings:   45, spendL: 0.44, topChain: 'Hilton'     },
]

// ─── Section C — Region → Country → City Drilldown ───────────────────────────

export const hotelDrilldown: HotelRegionRow[] = [
  // Asia
  { region: 'Asia', country: 'India',     city: 'Mumbai',    bookings: 1673, nights: 6892, spendL: 8.42, arr:  82, corpPct: 66, avgAdvDays:  7.2 },
  { region: 'Asia', country: 'India',     city: 'Pune',      bookings:  812, nights: 3248, spendL: 3.24, arr:  78, corpPct: 64, avgAdvDays:  6.8 },
  { region: 'Asia', country: 'India',     city: 'Chennai',   bookings:  641, nights: 2564, spendL: 2.86, arr:  90, corpPct: 70, avgAdvDays:  7.6 },
  { region: 'Asia', country: 'India',     city: 'Bengaluru', bookings:  611, nights: 2444, spendL: 2.64, arr:  88, corpPct: 68, avgAdvDays:  7.4 },
  { region: 'Asia', country: 'India',     city: 'Delhi',     bookings:  482, nights: 1928, spendL: 2.18, arr:  92, corpPct: 72, avgAdvDays:  8.2 },
  { region: 'Asia', country: 'India',     city: 'Hyderabad', bookings:  224, nights:  896, spendL: 0.96, arr:  82, corpPct: 62, avgAdvDays:  6.4 },
  { region: 'Asia', country: 'India',     city: 'Kolkata',   bookings:  164, nights:  656, spendL: 0.68, arr:  78, corpPct: 60, avgAdvDays:  6.2 },
  { region: 'Asia', country: 'India',     city: 'Kochi',     bookings:  108, nights:  432, spendL: 0.42, arr:  72, corpPct: 58, avgAdvDays:  5.8 },
  { region: 'Asia', country: 'Singapore', city: 'Singapore', bookings:   84, nights:  312, spendL: 1.12, arr: 359, corpPct: 78, avgAdvDays: 12.4 },
  { region: 'Asia', country: 'China',     city: 'Shanghai',  bookings:   64, nights:  248, spendL: 0.68, arr: 274, corpPct: 70, avgAdvDays: 10.2 },
  { region: 'Asia', country: 'China',     city: 'Beijing',   bookings:   45, nights:  168, spendL: 0.44, arr: 262, corpPct: 70, avgAdvDays:  9.8 },
  { region: 'Asia', country: 'UAE',       city: 'Dubai',     bookings:   86, nights:  348, spendL: 1.64, arr: 471, corpPct: 72, avgAdvDays: 11.2 },
  // Europe
  { region: 'Europe', country: 'UK',      city: 'London',    bookings:  188, nights:  744, spendL: 3.62, arr: 487, corpPct: 84, avgAdvDays: 14.8 },
  { region: 'Europe', country: 'France',  city: 'Paris',     bookings:   93, nights:  368, spendL: 1.48, arr: 402, corpPct: 76, avgAdvDays: 13.6 },
  { region: 'Europe', country: 'Germany', city: 'Frankfurt', bookings:   90, nights:  356, spendL: 1.24, arr: 348, corpPct: 78, avgAdvDays: 12.8 },
  // Americas
  { region: 'Americas', country: 'USA',   city: 'New York',  bookings:  420, nights: 1428, spendL: 2.86, arr: 200, corpPct: 74, avgAdvDays: 12.2 },
  { region: 'Americas', country: 'USA',   city: 'Chicago',   bookings:  248, nights:  844, spendL: 1.64, arr: 194, corpPct: 72, avgAdvDays: 11.8 },
  { region: 'Americas', country: 'USA',   city: 'San Francisco', bookings: 182, nights: 618, spendL: 1.34, arr: 217, corpPct: 76, avgAdvDays: 13.2 },
]

// ─── Section D Left — ARR by Country ─────────────────────────────────────────

export const hotelCountryARR: HotelCountryARRItem[] = [
  { country: 'United Kingdom',  arr: 487, bookings: 239 },
  { country: 'UAE',             arr: 423, bookings:  98 },
  { country: 'France',          arr: 402, bookings:  93 },
  { country: 'Singapore',       arr: 359, bookings:  83 },
  { country: 'Germany',         arr: 348, bookings:  90 },
  { country: 'China',           arr: 274, bookings: 109 },
  { country: 'United States',   arr: 202, bookings: 850 },
  { country: 'India',           arr:  92, bookings: 5034 },
]

// ─── Section D Right — Spend by Region (Donut) ───────────────────────────────

export const hotelRegionSpend: HotelRegionSpendItem[] = [
  { name: 'Asia',     spendL: 23.48 },
  { name: 'Europe',   spendL:  6.34 },
  { name: 'Americas', spendL:  5.84 },
  { name: 'Other',    spendL:  1.81 },
]

// ─── Section E — City Intelligence Table ─────────────────────────────────────

export const hotelCityTable: HotelCityTableRow[] = [
  { city: 'Mumbai',      country: 'India',         region: 'Asia',     bookings: 1673, nights: 6892, spendL:  8.42, arr:  82, topChain: 'Marriott',  corpPct: 66 },
  { city: 'Pune',        country: 'India',         region: 'Asia',     bookings:  812, nights: 3248, spendL:  3.24, arr:  78, topChain: 'Marriott',  corpPct: 64 },
  { city: 'Chennai',     country: 'India',         region: 'Asia',     bookings:  641, nights: 2564, spendL:  2.86, arr:  90, topChain: 'Accor',     corpPct: 70 },
  { city: 'Bengaluru',   country: 'India',         region: 'Asia',     bookings:  611, nights: 2444, spendL:  2.64, arr:  88, topChain: 'Marriott',  corpPct: 68 },
  { city: 'New York',    country: 'United States', region: 'Americas', bookings:  420, nights: 1428, spendL:  2.86, arr: 200, topChain: 'Marriott',  corpPct: 74 },
  { city: 'Delhi',       country: 'India',         region: 'Asia',     bookings:  482, nights: 1928, spendL:  2.18, arr:  92, topChain: 'IHCL',      corpPct: 72 },
  { city: 'London',      country: 'UK',            region: 'Europe',   bookings:  188, nights:  744, spendL:  3.62, arr: 487, topChain: 'Hilton',    corpPct: 84 },
  { city: 'Hyderabad',   country: 'India',         region: 'Asia',     bookings:  224, nights:  896, spendL:  0.96, arr:  82, topChain: 'Radisson',  corpPct: 62 },
  { city: 'Chicago',     country: 'United States', region: 'Americas', bookings:  248, nights:  844, spendL:  1.64, arr: 194, topChain: 'Marriott',  corpPct: 72 },
  { city: 'Paris',       country: 'France',        region: 'Europe',   bookings:   93, nights:  368, spendL:  1.48, arr: 402, topChain: 'Accor',     corpPct: 76 },
  { city: 'Dubai',       country: 'UAE',           region: 'Asia',     bookings:   86, nights:  348, spendL:  1.64, arr: 471, topChain: 'IHG',       corpPct: 72 },
  { city: 'Singapore',   country: 'Singapore',     region: 'Asia',     bookings:   84, nights:  312, spendL:  1.12, arr: 359, topChain: 'Accor',     corpPct: 78 },
  { city: 'Frankfurt',   country: 'Germany',       region: 'Europe',   bookings:   90, nights:  356, spendL:  1.24, arr: 348, topChain: 'Marriott',  corpPct: 78 },
  { city: 'San Francisco',country:'United States', region: 'Americas', bookings:  182, nights:  618, spendL:  1.34, arr: 217, topChain: 'Marriott',  corpPct: 76 },
  { city: 'Kolkata',     country: 'India',         region: 'Asia',     bookings:  164, nights:  656, spendL:  0.68, arr:  78, topChain: 'Accor',     corpPct: 60 },
  { city: 'Shanghai',    country: 'China',         region: 'Asia',     bookings:   64, nights:  248, spendL:  0.68, arr: 274, topChain: 'Marriott',  corpPct: 70 },
  { city: 'Kochi',       country: 'India',         region: 'Asia',     bookings:  108, nights:  432, spendL:  0.42, arr:  72, topChain: 'Lemon Tree',corpPct: 58 },
  { city: 'Beijing',     country: 'China',         region: 'Asia',     bookings:   45, nights:  168, spendL:  0.44, arr: 262, topChain: 'Hilton',    corpPct: 70 },
]
