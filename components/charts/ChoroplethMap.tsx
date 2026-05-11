"use client"
// components/charts/ChoroplethMap.tsx
// World choropleth + city bubble overlay — Leaflet-based, no API key
// Country fill = spend intensity · Amber circles = cities (size = bookings)

import { useEffect, useRef, useState } from "react"
import type { HotelCountryMapItem, HotelCityBubble } from "@/types/analytics"

// ─── Types ────────────────────────────────────────────────────────────────────

interface ChoroplethMapProps {
  countryData:     HotelCountryMapItem[]
  cityBubbles:     HotelCityBubble[]
  onCountryClick?: (iso3: string) => void
}

interface TooltipState {
  x: number
  y: number
  content: React.ReactNode
}

// ─── Color scale (sage → forest green) ───────────────────────────────────────

function spendColor(intensity: number): string {
  if (intensity === 0) return "#EEF3EE"
  const t = Math.min(1, Math.max(0, intensity))
  const stops: [number, number, number][] = [
    [212, 232, 212],
    [142, 196, 163],
    [74,  153, 108],
    [31,  100,  68],
    [15,   57,  37],
  ]
  const seg  = t * (stops.length - 1)
  const lo   = Math.floor(seg)
  const hi   = Math.min(stops.length - 1, lo + 1)
  const frac = seg - lo
  const r    = Math.round(stops[lo][0] + frac * (stops[hi][0] - stops[lo][0]))
  const g    = Math.round(stops[lo][1] + frac * (stops[hi][1] - stops[lo][1]))
  const b    = Math.round(stops[lo][2] + frac * (stops[hi][2] - stops[lo][2]))
  return `rgb(${r},${g},${b})`
}

function fmtSpend(l: number): string {
  if (l >= 100) return `₹${(l / 100).toFixed(1)}Cr`
  if (l >= 1)   return `₹${l.toFixed(2)}L`
  return `₹${(l * 100).toFixed(0)}K`
}

// ─── ISO Numeric → ISO3 (unique keys only) ───────────────────────────────────

function getNumericToIso3(): Record<string, string> {
  return {
    "4":  "AFG", "8":  "ALB", "12": "DZA", "24": "AGO", "32": "ARG",
    "36": "AUS", "40": "AUT", "50": "BGD", "56": "BEL", "64": "BTN",
    "68": "BOL", "76": "BRA", "100":"BGR", "104":"MMR", "116":"KHM",
    "120":"CMR", "124":"CAN", "144":"LKA", "152":"CHL", "156":"CHN",
    "170":"COL", "180":"COD", "191":"HRV", "192":"CUB", "196":"CYP",
    "203":"CZE", "204":"BEN", "208":"DNK", "218":"ECU", "231":"ETH",
    "246":"FIN", "250":"FRA", "266":"GAB", "276":"DEU", "288":"GHA",
    "300":"GRC", "320":"GTM", "324":"GIN", "332":"HTI", "340":"HND",
    "348":"HUN", "356":"IND", "360":"IDN", "364":"IRN", "368":"IRQ",
    "372":"IRL", "376":"ISR", "380":"ITA", "388":"JAM", "392":"JPN",
    "398":"KAZ", "400":"JOR", "404":"KEN", "408":"PRK", "410":"KOR",
    "414":"KWT", "418":"LAO", "422":"LBN", "430":"LBR", "434":"LBY",
    "450":"MDG", "458":"MYS", "466":"MLI", "484":"MEX", "504":"MAR",
    "508":"MOZ", "516":"NAM", "524":"NPL", "528":"NLD", "554":"NZL",
    "558":"NIC", "562":"NER", "566":"NGA", "578":"NOR", "586":"PAK",
    "591":"PAN", "604":"PER", "608":"PHL", "616":"POL", "620":"PRT",
    "634":"QAT", "642":"ROU", "643":"RUS", "682":"SAU", "686":"SEN",
    "694":"SLE", "704":"VNM", "706":"SOM", "710":"ZAF", "716":"ZWE",
    "724":"ESP", "729":"SDN", "752":"SWE", "756":"CHE", "760":"SYR",
    "764":"THA", "784":"ARE", "788":"TUN", "792":"TUR", "800":"UGA",
    "804":"UKR", "818":"EGY", "826":"GBR", "840":"USA", "858":"URY",
    "862":"VEN", "887":"YEM", "894":"ZMB",
  }
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function ChoroplethMap({ countryData, cityBubbles, onCountryClick }: ChoroplethMapProps) {
  const mapRef      = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstance = useRef<any>(null)
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  const [ready,   setReady]   = useState(false)

  const countryLookup = Object.fromEntries(countryData.map(d => [d.country.toUpperCase(), d]))
  const maxSpend      = Math.max(1, ...countryData.map(d => d.spendL))
  const maxBookings   = Math.max(1, ...cityBubbles.map(b => b.bookings))

  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return
    if (mapInstance.current) return

    import("leaflet").then((L) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const Lf = (L.default ?? L) as any

      // Fix Webpack icon paths
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (Lf.Icon.Default.prototype as any)._getIconUrl
      Lf.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl:       "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl:     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      })

      const map = Lf.map(mapRef.current!, {
        center: [20, 10], zoom: 2, minZoom: 2, maxZoom: 7,
        zoomControl: true, attributionControl: false, scrollWheelZoom: true,
      })
      mapInstance.current = map

      // Base tile + label layers
      Lf.tileLayer("https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png",
        { subdomains: "abcd", maxZoom: 19 }
      ).addTo(map)
      Lf.tileLayer("https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png",
        { subdomains: "abcd", maxZoom: 19, opacity: 0.6, pane: "shadowPane" }
      ).addTo(map)

      // Load world TopoJSON → GeoJSON choropleth
      fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
        .then(r => r.json())
        .then(topology => import("topojson-client").then(({ feature }) => feature(topology, topology.objects.countries)))
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .then((geoJson: any) => {
          const numericToIso3 = getNumericToIso3()

          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          Lf.geoJSON(geoJson, {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            style: (feature: any) => {
              const numId = feature?.id?.toString() ?? ""
              const iso3  = numericToIso3[numId]?.toUpperCase() ?? ""
              const d     = countryLookup[iso3]
              const intensity = d ? d.spendL / maxSpend : 0
              return {
                fillColor: spendColor(intensity), fillOpacity: d ? 0.85 : 0.3,
                color: "#FFFFFF", weight: 0.6, opacity: 0.8,
              }
            },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onEachFeature: (feature: any, layer: any) => {
              const numId = feature?.id?.toString() ?? ""
              const iso3  = numericToIso3[numId]?.toUpperCase() ?? ""
              const d     = countryLookup[iso3]

              layer.on({
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                mouseover: (e: any) => {
                  layer.setStyle({ weight: 2, color: "#1F4832", fillOpacity: d ? 0.95 : 0.4 })
                  if (d) {
                    setTooltip({
                      x: e.originalEvent.clientX,
                      y: e.originalEvent.clientY,
                      content: (
                        <CountryTooltip
                          name={d.countryName} bookings={d.bookings}
                          nights={d.nights} spendL={d.spendL}
                          arr={d.arr} corpPct={d.corpPct}
                        />
                      ),
                    })
                  }
                },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                mousemove: (e: any) => {
                  setTooltip(prev => prev ? { ...prev, x: e.originalEvent.clientX, y: e.originalEvent.clientY } : null)
                },
                mouseout: () => {
                  layer.setStyle({ weight: 0.6, color: "#FFFFFF", fillOpacity: d ? 0.85 : 0.3 })
                  setTooltip(null)
                },
                click: () => { if (iso3 && onCountryClick) onCountryClick(iso3) },
              })
            },
          }).addTo(map)

          setReady(true)
        })

      // City bubble markers
      cityBubbles.forEach(city => {
        const radius = 4 + (city.bookings / maxBookings) * 18

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const circle = Lf.circleMarker([city.lat, city.lng], {
          radius, fillColor: "#F59E0B", fillOpacity: 0.75,
          color: "#1F4832", weight: 1.2,
        }).addTo(map)

        circle.on({
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          mouseover: (e: any) => {
            setTooltip({
              x: e.originalEvent.clientX,
              y: e.originalEvent.clientY,
              content: (
                <CityTooltip
                  city={city.city} country={city.country}
                  bookings={city.bookings} spendL={city.spendL}
                  topChain={city.topChain}
                />
              ),
            })
          },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          mousemove: (e: any) => {
            setTooltip(prev => prev ? { ...prev, x: e.originalEvent.clientX, y: e.originalEvent.clientY } : null)
          },
          mouseout: () => setTooltip(null),
        })
      })
    })

    return () => {
      if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" />

      <div className="relative w-full rounded-xl overflow-hidden border border-sage-border bg-white">
        <div ref={mapRef} style={{ width: "100%", height: "480px" }} />

        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-[500]">
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-full border-2 border-forest border-t-transparent animate-spin" />
              <p className="text-xs text-sage-mid">Loading map…</p>
            </div>
          </div>
        )}

        {tooltip && (
          <div
            className="fixed z-[9999] pointer-events-none bg-forest text-white text-xs rounded-xl px-3 py-2.5 shadow-xl min-w-[170px]"
            style={{ left: tooltip.x + 14, top: tooltip.y - 14 }}
          >
            {tooltip.content}
          </div>
        )}

        <SpendLegend maxSpend={maxSpend} />
        <BubbleLegend maxBookings={maxBookings} />
      </div>
    </>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Row({ label, value }: { label: string; value: string }) {
  return (
    <p className="flex justify-between gap-4">
      <span className="text-white/65">{label}</span>
      <span className="font-mono font-medium">{value}</span>
    </p>
  )
}

function CountryTooltip({ name, bookings, nights, spendL, arr, corpPct }: {
  name: string; bookings: number; nights: number; spendL: number; arr: number; corpPct: number
}) {
  return (
    <div className="space-y-1">
      <p className="font-semibold text-sm border-b border-white/20 pb-1 mb-1">{name}</p>
      <Row label="Bookings" value={bookings.toLocaleString("en-IN")} />
      <Row label="Nights"   value={nights.toLocaleString("en-IN")} />
      <Row label="Spend"    value={fmtSpend(spendL)} />
      <Row label="ARR"      value={`₹${arr}/night`} />
      <Row label="Corp %"   value={`${corpPct}%`} />
    </div>
  )
}

function CityTooltip({ city, country, bookings, spendL, topChain }: {
  city: string; country: string; bookings: number; spendL: number; topChain: string
}) {
  return (
    <div className="space-y-1">
      <p className="font-semibold text-sm border-b border-white/20 pb-1 mb-1">{city}</p>
      <Row label="Country"   value={country} />
      <Row label="Bookings"  value={bookings.toLocaleString("en-IN")} />
      <Row label="Spend"     value={fmtSpend(spendL)} />
      <Row label="Top chain" value={topChain} />
    </div>
  )
}

function SpendLegend({ maxSpend }: { maxSpend: number }) {
  const stops = [0.05, 0.25, 0.5, 0.75, 1]
  return (
    <div className="absolute bottom-4 left-4 z-[400] bg-white/92 backdrop-blur-sm border border-sage-border rounded-xl px-3 py-2.5 text-xs shadow-card space-y-1.5">
      <p className="text-sage-mid font-medium uppercase tracking-wide text-[10px]">Hotel spend</p>
      <div className="h-2 w-28 rounded-full" style={{ background: `linear-gradient(to right, ${stops.map(s => spendColor(s)).join(", ")})` }} />
      <div className="flex justify-between text-sage-muted text-[10px]">
        <span>Low</span><span>{fmtSpend(maxSpend)}</span>
      </div>
      <div className="border-t border-sage-border pt-1.5 flex items-center gap-1.5 text-sage-mid">
        <span className="inline-block rounded-full border border-forest flex-shrink-0" style={{ width: 12, height: 12, background: "#F59E0B", opacity: 0.8 }} />
        <span className="text-[10px]">City (size = bookings)</span>
      </div>
    </div>
  )
}

function BubbleLegend({ maxBookings }: { maxBookings: number }) {
  const tiers = [{ label: "Low", frac: 0.15 }, { label: "Mid", frac: 0.5 }, { label: "High", frac: 1.0 }]
  return (
    <div className="absolute bottom-4 right-4 z-[400] bg-white/92 backdrop-blur-sm border border-sage-border rounded-xl px-3 py-2.5 text-xs shadow-card">
      <p className="text-sage-mid font-medium uppercase tracking-wide text-[10px] mb-2">City bookings</p>
      <div className="flex items-end gap-3">
        {tiers.map(t => {
          const r = Math.round(4 + t.frac * 18)
          const count = t.frac === 1.0
            ? maxBookings
            : t.frac === 0.5
            ? Math.round(maxBookings * 0.5)
            : Math.round(maxBookings * 0.15)
          return (
            <div key={t.label} className="flex flex-col items-center gap-1">
              <div className="rounded-full border border-forest"
                style={{ width: r * 2, height: r * 2, background: "#F59E0B", opacity: 0.75, flexShrink: 0 }}
              />
              <span className="text-sage-muted text-[9px]">{count.toLocaleString("en-IN")}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}