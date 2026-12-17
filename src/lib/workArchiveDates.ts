/** Date helpers for the Work archive: display and sort project date ranges. */

/** True for open-ended ranges such as "2025 to now" or "2025-present". */
export function isOngoing(dateRange: string | undefined): boolean {
  if (!dateRange) return false
  return /\b(now|present|ongoing|current)\b/i.test(dateRange)
}

export function parseYear(
  dateRange: string | undefined,
  position: 'first' | 'last',
  currentYear: number = new Date().getFullYear()
): number {
  if (!dateRange) return 0
  const years = dateRange.match(/\d{4}/g)
  if (!years?.length) return 0
  if (position === 'last') {
    // An open-ended range runs through the current year.
    if (isOngoing(dateRange))
      return Math.max(currentYear, Number.parseInt(years[years.length - 1], 10))
    return Number.parseInt(years[years.length - 1], 10)
  }
  return Number.parseInt(years[0], 10)
}

/** "2025-2026" reads as "2025-26"; "2025 to now" stays "2025 to now". */
export function shortYears(dateRange: string | undefined): string {
  if (!dateRange) return ''
  const first = parseYear(dateRange, 'first')
  if (!first) return dateRange
  if (isOngoing(dateRange)) return `${first} to now`
  const last = parseYear(dateRange, 'last')
  if (first === last) return String(first)
  return `${first}-${String(last).slice(2)}`
}

/** Comparator for "Newest first": later end year first, ongoing roles ahead of same-year finished work. */
export function compareNewest(
  a: string | undefined,
  b: string | undefined,
  currentYear: number = new Date().getFullYear()
): number {
  const diff = parseYear(b, 'last', currentYear) - parseYear(a, 'last', currentYear)
  if (diff !== 0) return diff
  return Number(isOngoing(b)) - Number(isOngoing(a))
}
