"use client"

import { useMemo, useCallback } from "react"
import { CHART_COLORS } from "@/lib/utils/constants"
import type { SankeyNode, SankeyLink } from "@/types/finance"

interface SankeyChartProps {
  nodes:  SankeyNode[]
  links:  SankeyLink[]
  height?: number
  onNodeClick?: (nodeId: string) => void
}

interface ComputedNode extends SankeyNode {
  x: number
  y: number
  w: number
  h: number
  totalOut: number
  totalIn:  number
}

interface ComputedLink {
  source: ComputedNode
  target: ComputedNode
  value:  number
  d:      string   // SVG path
  color:  string
  label:  string
}

const PAD  = { top: 16, left: 12, right: 12, bottom: 24 }
const NODE_W   = 14
const NODE_GAP = 16

function buildLayout(
  nodes: SankeyNode[],
  links: SankeyLink[],
  width: number,
  height: number,
): { cNodes: Record<string, ComputedNode>; cLinks: ComputedLink[] } {
  // Determine columns by traversal depth
  const columns: string[][] = []
  const col: Record<string, number> = {}
  const sourceIds = new Set(links.map(l => l.source))
  const targetIds = new Set(links.map(l => l.target))

  // col 0 = pure sources, col last = pure sinks
  nodes.forEach(n => {
    if (!targetIds.has(n.id)) col[n.id] = 0
    else if (!sourceIds.has(n.id)) col[n.id] = 3
  })
  // Assign remaining by max source depth
  let changed = true
  while (changed) {
    changed = false
    links.forEach(l => {
      const sc = col[l.source]
      if (sc !== undefined && col[l.target] === undefined) {
        col[l.target] = sc + 1
        changed = true
      }
    })
  }
  nodes.forEach(n => { if (col[n.id] === undefined) col[n.id] = 1 })

  const maxCol = Math.max(...Object.values(col))
  const usableW = width  - PAD.left - PAD.right
  const usableH = height - PAD.top  - PAD.bottom
  const colX = (c: number) => PAD.left + (c / maxCol) * usableW

  // Group nodes per column
  const byCol: Record<number, string[]> = {}
  nodes.forEach(n => {
    const c = col[n.id]
    if (!byCol[c]) byCol[c] = []
    byCol[c].push(n.id)
  })

  // Compute total value per node
  const totalIn:  Record<string, number> = {}
  const totalOut: Record<string, number> = {}
  links.forEach(l => {
    totalOut[l.source] = (totalOut[l.source] ?? 0) + l.value
    totalIn[l.target]  = (totalIn[l.target]  ?? 0) + l.value
  })
  nodes.forEach(n => {
    if (!totalIn[n.id])  totalIn[n.id]  = 0
    if (!totalOut[n.id]) totalOut[n.id] = 0
  })
  const total = Math.max(...Object.values({ ...totalIn, ...totalOut }))

  // Lay out nodes vertically in each column
  const cNodes: Record<string, ComputedNode> = {}
  Object.entries(byCol).forEach(([cStr, ids]) => {
    const c = Number(cStr)
    const totalH = ids.reduce((sum, id) => {
      const nodeVal = Math.max(totalIn[id] ?? 0, totalOut[id] ?? 0)
      return sum + Math.max((nodeVal / total) * usableH, 8)
    }, 0) + NODE_GAP * (ids.length - 1)

    let yOff = PAD.top + (usableH - totalH) / 2
    ids.forEach(id => {
      const nodeVal = Math.max(totalIn[id] ?? 0, totalOut[id] ?? 0)
      const h = Math.max((nodeVal / total) * usableH, 8)
      const n = nodes.find(n => n.id === id)!
      cNodes[id] = { ...n, x: colX(c), y: yOff, w: NODE_W, h, totalIn: totalIn[id] ?? 0, totalOut: totalOut[id] ?? 0 }
      yOff += h + NODE_GAP
    })
  })

  // Build link paths (cubic bezier)
  const srcOff: Record<string, number> = {}
  const tgtOff: Record<string, number> = {}

  const cLinks: ComputedLink[] = links.map(l => {
    const s = cNodes[l.source]
    const t = cNodes[l.target]
    const totalS = s.totalOut || 1
    const totalT = t.totalIn  || 1
    const sh = (l.value / totalS) * s.h
    const th = (l.value / totalT) * t.h

    if (srcOff[l.source] === undefined) srcOff[l.source] = 0
    if (tgtOff[l.target] === undefined) tgtOff[l.target] = 0

    const sy0 = s.y + srcOff[l.source]
    const ty0 = t.y + tgtOff[l.target]
    srcOff[l.source] += sh
    tgtOff[l.target] += th

    const sx = s.x + NODE_W
    const tx = t.x
    const mx = (sx + tx) / 2

    const d = `M${sx},${sy0} C${mx},${sy0} ${mx},${ty0} ${tx},${ty0}
               L${tx},${ty0 + th} C${mx},${ty0 + th} ${mx},${sy0 + sh} ${sx},${sy0 + sh} Z`

    return {
      source: s,
      target: t,
      value:  l.value,
      d,
      color:  s.color,
      label:  `${s.label} → ${t.label}: ₹${l.value.toFixed(2)}L`,
    }
  })

  return { cNodes, cLinks }
}

export function SankeyChart({ nodes, links, height = 340, onNodeClick }: SankeyChartProps) {
  const width = 800   // SVG internal coord space; ResponsiveContainer scales it

  const { cNodes, cLinks } = useMemo(
    () => buildLayout(nodes, links, width, height),
    [nodes, links, width, height]
  )

  const handleClick = useCallback((id: string) => onNodeClick?.(id), [onNodeClick])

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      style={{ height }}
      aria-label="Spend flow Sankey diagram"
    >
      {/* Links */}
      {cLinks.map((l, i) => (
        <g key={i}>
          <path d={l.d} fill={l.color} fillOpacity={0.22} stroke={l.color} strokeOpacity={0.35} strokeWidth={0.5}>
            <title>{l.label}</title>
          </path>
        </g>
      ))}

      {/* Nodes */}
      {Object.values(cNodes).map((n) => (
        <g
          key={n.id}
          onClick={() => handleClick(n.id)}
          className={onNodeClick ? 'cursor-pointer' : ''}
          role={onNodeClick ? 'button' : undefined}
          aria-label={n.label}
        >
          <rect x={n.x} y={n.y} width={n.w} height={n.h} fill={n.color} rx={3} />
          <text
            x={n.x + n.w + 5}
            y={n.y + n.h / 2}
            dominantBaseline="middle"
            fontSize={10}
            fill={CHART_COLORS.tertiary}
            fontFamily="inherit"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  )
}
