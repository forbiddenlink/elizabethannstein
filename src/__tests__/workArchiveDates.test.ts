import { describe, expect, it } from 'vitest'
import { compareNewest, shortYears } from '@/lib/workArchiveDates'

describe('work archive dates', () => {
  it('keeps "to now" in the displayed year for ongoing roles', () => {
    expect(shortYears('2025 to now')).toBe('2025 to now')
  })

  it('still shortens finished ranges', () => {
    expect(shortYears('2025-2026')).toBe('2025-26')
    expect(shortYears('2026')).toBe('2026')
  })

  it('sorts ongoing roles ahead of completed projects under Newest first', () => {
    const ranges = ['2026', '2025 to now', '2024']
    const sorted = [...ranges].sort((a, b) => compareNewest(a, b, 2026))
    expect(sorted).toEqual(['2025 to now', '2026', '2024'])
  })
})
