import { getGalaxyById } from '@/lib/galaxyData'
import { isProofCatalogProject } from '@/lib/proofLayer'
import type { Project } from '@/lib/types'

export interface ContentsRow {
  /** 1-based position in the list. */
  number: number
  id: string
  title: string
  /** Copied from `links.live` in the project data, never composed. */
  url: string
  /** `url` without protocol and `www.`, for display. */
  host: string
  /** `Project.galaxy`, the galaxy id. */
  galaxy: string
  /** Display name from the galaxy data (falls back to the id if the galaxy is unknown). */
  galaxyName: string
  /** Set only for products owned by an employer, so the list does not read as her own tool. */
  company?: string
}

function displayHost(url: string): string {
  return url
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '')
}

function isWebUrl(url: string): boolean {
  try {
    const { protocol } = new URL(url)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}

/** Case studies the home page leads with, in reading order. The full list lives at /work. */
export const HOME_CONTENTS_IDS = [
  'trace',
  'timeslip-search',
  'rocket-vitals',
  'testimoniq',
  'every-jot',
  'specter',
  'ally-a11y',
  'personaudit',
] as const

/** The curated home subset of `rows`, in `HOME_CONTENTS_IDS` order, renumbered from 1. */
export function curateContents(rows: readonly ContentsRow[]): ContentsRow[] {
  return HOME_CONTENTS_IDS.flatMap((id) => rows.find((r) => r.id === id) ?? []).map((row, i) => ({
    ...row,
    number: i + 1,
  }))
}

/**
 * The homepage contents list: shipped (proof-tier, non-archived) projects that already carry
 * a live URL in galaxyData. Order follows the data, so the list cannot drift from /work.
 */
export function buildContents(projects: readonly Project[]): ContentsRow[] {
  return projects
    .flatMap((p) => {
      const url = p.links?.live
      if (p.status === 'archived' || !isProofCatalogProject(p) || !url || !isWebUrl(url)) return []
      return [
        {
          id: p.id,
          title: p.title,
          url,
          host: displayHost(url),
          galaxy: p.galaxy,
          galaxyName: getGalaxyById(p.galaxy)?.name ?? p.galaxy,
          ...(p.company === 'Rocket Park' ? { company: p.company } : {}),
        },
      ]
    })
    .map((row, i) => ({ ...row, number: i + 1 }))
}
