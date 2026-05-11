'use client'
// Section E Left — Non-compliant travellers ranked by impact

import type { NonCompliantTraveller } from '@/types/analytics'

interface NonCompliantTableProps {
  data:      NonCompliantTraveller[]
  threshold: number
}

export function NonCompliantTable({ data, threshold }: NonCompliantTableProps) {
  const total = data.reduce((s, r) => s + r.costPremiumCr, 0)

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-sage-border">
            {['Traveller', 'BU', 'Non-compliant trips', 'Avg AP Days', 'Cost Premium'].map(h => (
              <th
                key={h}
                className="pb-3 text-xs font-medium text-sage-muted uppercase tracking-wide whitespace-nowrap px-2 first:pl-0 last:pr-0 text-left"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.name} className="border-b border-sage-border/50 hover:bg-sage/50 transition-colors">
              <td className="py-3 px-2 pl-0 font-medium text-forest whitespace-nowrap">{row.name}</td>
              <td className="py-3 px-2 text-xs text-sage-mid">{row.bu}</td>
              <td className="py-3 px-2 font-mono text-danger">{row.nonCompliantTrips}</td>
              <td className={`py-3 px-2 font-mono text-xs ${
                row.avgAdvanceDays < 3 ? 'text-danger' : 'text-sage-mid'
              }`}>
                {row.avgAdvanceDays.toFixed(1)}d
              </td>
              <td className="py-3 px-2 pr-0 font-mono font-semibold text-danger">
                ₹{(row.costPremiumCr * 100).toFixed(0)}L
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-sage-border">
            <td colSpan={4} className="pt-3 px-2 pl-0 text-xs font-medium text-sage-mid">
              Total recoverable savings (ADV_PURCHACE &lt; {threshold}d)
            </td>
            <td className="pt-3 px-2 pr-0 text-right font-mono font-bold text-forest">
              ₹{(total * 100).toFixed(0)}L
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
