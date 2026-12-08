'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import type { ContentsRow } from '@/lib/contents'
import { buildFilters } from '@/lib/contentsFilter'
import styles from './ContentsList.module.css'

/**
 * Contents sheet: one numbered tile per shipped project (name, galaxy, live URL). A real
 * ordered list of real links, in reading order. Rows come from galaxyData via buildContents.
 *
 * The server HTML always holds every row. The galaxy filter is progressive enhancement: its
 * buttons mount after hydration and only toggle `hidden` on rows, so with JS off nothing is
 * lost. Row numbers are hidden while a filter is on, because the surviving rows would
 * otherwise read 03, 07, 12 as if numbers were missing.
 */
export function ContentsList({
  rows,
  total,
  allHref,
}: Readonly<{
  rows: readonly ContentsRow[]
  /** Size of the full catalogue when `rows` is a curated subset. */
  total?: number
  /** Where the full list lives. Setting it turns off the filter, which only makes sense on a full list. */
  allHref?: string
}>) {
  const [enhanced, setEnhanced] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => setEnhanced(true), [])
  const filters = useMemo(() => buildFilters(rows), [rows])
  if (rows.length === 0) return null
  const activeFilter = filters.find((f) => f.id === active)
  const status = activeFilter
    ? `Showing ${activeFilter.count} of ${rows.length} projects: ${activeFilter.name}`
    : `Showing all ${rows.length} projects`
  return (
    <section className={`eSect ${styles.sheet}`} aria-labelledby="contents-heading">
      <div className={styles.wrap}>
        <div className="eSectHead">
          <h2 id="contents-heading">
            <span className={styles.numeral} aria-hidden="true">
              I
            </span>
            Contents
          </h2>
          {allHref && total ? (
            <p>
              {rows.length} of {total} shipped projects with a live site.{' '}
              <Link href={allHref}>See every project in Work</Link>
            </p>
          ) : (
            <p>{rows.length} shipped projects with a live site</p>
          )}
        </div>
        {enhanced && !allHref && filters.length > 1 ? (
          <fieldset className={styles.filters}>
            <legend className={styles.legend}>Filter projects by type</legend>
            <button
              type="button"
              className={styles.chip}
              aria-pressed={active === null}
              onClick={() => setActive(null)}
            >
              All <span className={styles.count}>{rows.length}</span>
            </button>
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={styles.chip}
                aria-pressed={active === f.id}
                onClick={() => setActive(f.id)}
              >
                {f.name} <span className={styles.count}>{f.count}</span>
              </button>
            ))}
          </fieldset>
        ) : null}
        {enhanced && !allHref ? (
          <p className={styles.status} role="status">
            {status}
          </p>
        ) : null}
        <ol className={styles.list} data-filtered={activeFilter ? '' : undefined}>
          {rows.map((row) => (
            <li
              key={row.id}
              className={styles.row}
              data-galaxy={row.galaxy}
              hidden={activeFilter !== undefined && row.galaxy !== activeFilter.id}
            >
              <span className={styles.tag}>
                <span className={styles.num} aria-hidden="true">
                  {String(row.number).padStart(2, '0')}
                </span>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.galaxyName}>{row.galaxyName}</span>
              </span>
              <Link href={`/work/${row.id}`} className={styles.name}>
                {row.title}
                {row.company ? <span className={styles.company}> at {row.company}</span> : null}
              </Link>
              <a
                href={row.url}
                className={styles.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${row.title} live site, ${row.host}`}
              >
                {row.host}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
