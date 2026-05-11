"use client"

import { useState, useEffect } from "react"
import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import type { RouteArc } from "@/types/analytics"

// ─── City lat/lng coordinates ─────────────────────────────────────────────────

const CITIES: Record<string, { lat: number; lng: number }> = {
  DEL: { lat: 28.6139, lng:  77.2090 },   // Delhi
  BOM: { lat: 19.0760, lng:  72.8777 },   // Mumbai
  MAA: { lat: 13.0827, lng:  80.2707 },   // Chennai
  BLR: { lat: 12.9716, lng:  77.5946 },   // Bangalore
  HYD: { lat: 17.3850, lng:  78.4867 },   // Hyderabad
  PNQ: { lat: 18.5204, lng:  73.8567 },   // Pune
  CCU: { lat: 22.5726, lng:  88.3639 },   // Kolkata
  AMD: { lat: 23.0225, lng:  72.5714 },   // Ahmedabad
  COK: { lat:  9.9312, lng:  76.2673 },   // Kochi
  SIN: { lat:  1.3521, lng: 103.8198 },   // Singapore
  DXB: { lat: 25.2048, lng:  55.2708 },   // Dubai
  LHR: { lat: 51.4700, lng:  -0.4543 },   // London
}

const DOM_COLOR = '#1F4842'
const INT_COLOR = '#FBBF24'

// ─── Quadratic bezier curve approximation between two geo-points ──────────────

function getCurvedPath(lat1: number, lng1: number, lat2: number, lng2: number, n = 60): [number, number][] {
  const midLat = (lat1 + lat2) / 2
  const midLng = (lng1 + lng2) / 2
  const dLat   = lat2 - lat1
  const dLng   = lng2 - lng1
  const len    = Math.sqrt(dLat * dLat + dLng * dLng)
  if (len < 0.001) return [[lat1, lng1], [lat2, lng2]]
  const k    = len * 0.28            // curvature factor
  const cLat = midLat - (dLng / len) * k
  const cLng = midLng + (dLat / len) * k
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n
    return [
      (1-t)*(1-t)*lat1 + 2*(1-t)*t*cLat + t*t*lat2,
      (1-t)*(1-t)*lng1 + 2*(1-t)*t*cLng + t*t*lng2,
    ] as [number, number]
  })
}

// ─── Auto-fit bounds to show all cities ───────────────────────────────────────

function FitBounds() {
  const map = useMap()
  useEffect(() => {
    const coords = Object.values(CITIES).map(c => [c.lat, c.lng] as [number, number])
    map.fitBounds(L.latLngBounds(coords), { padding: [50, 70] })
  }, [map])
  return null
}

// ─── Component ────────────────────────────────────────────────────────────────

interface RouteMapLeafletProps {
  arcs: RouteArc[]
}

export function RouteMapLeaflet({ arcs }: RouteMapLeafletProps) {
  const [filter, setFilter] = useState<'all' | 'DOM' | 'INT'>('all')

  const visibleArcs = filter === 'all' ? arcs : arcs.filter(a => a.segment === filter)
  const maxTrips    = Math.max(...arcs.map(a => a.trips))

  return (
    <div className="flex flex-col gap-3">
      {/* Controls */}
      <div className="flex items-center gap-2 flex-wrap">
        {(['all', 'DOM', 'INT'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
              filter === f
                ? 'bg-forest text-white border-forest'
                : 'bg-white text-sage-mid border-sage-border hover:border-forest hover:text-forest'
            }`}
          >
            {f === 'all' ? 'All Routes' : f === 'DOM' ? 'Domestic' : 'International'}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-4 text-xs text-sage-mid">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-5 h-0.5 rounded-full" style={{ backgroundColor: DOM_COLOR }} />
            Domestic
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-5 h-0.5 rounded-full" style={{ backgroundColor: INT_COLOR }} />
            International
          </span>
          <span className="text-sage-muted">Scroll to zoom · drag to pan</span>
        </div>
      </div>

      {/* Map */}
      <div className="rounded-xl overflow-hidden border border-sage-border" style={{ height: 440 }}>
        <MapContainer
          center={[20, 75]}
          zoom={4}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom
          zoomControl
        >
          {/* CartoDB light tiles — clean, no API key required */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            subdomains="abcd"
            maxZoom={10}
          />

          {/* Auto-fit to all cities on first render */}
          <FitBounds />

          {/* Route arcs */}
          {visibleArcs.map((arc) => {
            const from = CITIES[arc.origin]
            const to   = CITIES[arc.dest]
            if (!from || !to) return null
            const color  = arc.segment === 'DOM' ? DOM_COLOR : INT_COLOR
            const weight = 1.2 + (arc.trips / maxTrips) * 5
            const path   = getCurvedPath(from.lat, from.lng, to.lat, to.lng)
            return (
              <Polyline
                key={arc.id}
                positions={path}
                pathOptions={{ color, weight, opacity: 0.55 }}
                eventHandlers={{
                  mouseover: (e) => e.target.setStyle({ opacity: 1, weight: weight + 1.5 }),
                  mouseout:  (e) => e.target.setStyle({ opacity: 0.55, weight }),
                }}
              >
                <Tooltip sticky className="route-hover-tooltip">
                  <strong>{arc.origin} ↔ {arc.dest}</strong>
                  <br />
                  <span style={{ opacity: 0.8 }}>
                    {arc.trips.toLocaleString('en-IN')} trips &nbsp;·&nbsp;
                    {arc.segment === 'DOM' ? 'Domestic' : 'International'}
                  </span>
                </Tooltip>
              </Polyline>
            )
          })}

          {/* City markers with permanent code labels */}
          {Object.entries(CITIES).map(([code, city]) => (
            <CircleMarker
              key={code}
              center={[city.lat, city.lng]}
              radius={5}
              pathOptions={{
                fillColor: '#FFFFFF',
                fillOpacity: 1,
                color: '#1F4842',
                weight: 2,
              }}
            >
              <Tooltip permanent direction="top" offset={[0, -8]} className="city-label">
                {code}
              </Tooltip>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  )
}
