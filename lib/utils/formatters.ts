// lib/utils/formatters.ts

/** Format a raw rupee number into Cr / L / K display string */
export function formatCurrency(
  value: number,
  opts: { decimals?: number; prefix?: string } = {}
): string {
  const { decimals = 1, prefix = '₹' } = opts
  if (value >= 10_000_000) return `${prefix} ${(value / 10_000_000).toFixed(decimals)} Cr`
  if (value >= 100_000)    return `${prefix} ${(value / 100_000).toFixed(decimals)} L`
  if (value >= 1_000)      return `${prefix} ${(value / 1_000).toFixed(decimals)} K`
  return `${prefix} ${value.toFixed(0)}`
}

/** Format a percentage with sign */
export function formatPercent(value: number, opts: { sign?: boolean } = {}): string {
  const { sign = false } = opts
  const prefix = sign && value > 0 ? '+' : ''
  return `${prefix}${value.toFixed(1)}%`
}

/** Format a large number with commas */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-IN').format(value)
}

/** Format a date string */
export function formatDate(date: Date | string, opts?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-IN', opts ?? { day: '2-digit', month: 'short', year: 'numeric' })
}

/** Chart Y-axis tick formatter: shows L / Cr suffix */
export function formatChartCurrency(value: number): string {
  if (value >= 100)  return `₹${value}Cr`
  if (value >= 1)    return `₹${value}L`
  return `₹${value}`
}
