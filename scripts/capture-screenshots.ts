/**
 * Retake the project screenshots from the live sites.
 *
 * Reads every project with a web `links.live` from galaxyData, opens it at 1440x900, waits for
 * fonts, dismisses cookie banners, and writes a webp next to the name the screenshot map already
 * uses (src/lib/projectScreenshots.ts), or `<id>.webp` for a project that has none yet.
 * A site that errors, or lands on an error or bot-check page, is skipped and listed, so a good
 * existing image is never replaced by a bad one.
 *
 * Usage:
 *   pnpm exec tsx scripts/capture-screenshots.ts [--out <dir>] [--only id,id]
 *
 * Prerequisites: pnpm exec playwright install chromium
 */

import { existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium, type Page } from '@playwright/test'
import sharp from 'sharp'
import { allProjects } from '../src/lib/galaxyData'
import { PROJECT_SCREENSHOTS } from '../src/lib/projectScreenshots'

const arg = (name: string): string | undefined => {
  const i = process.argv.indexOf(`--${name}`)
  return i === -1 ? undefined : process.argv[i + 1]
}

const OUT_DIR = resolve(process.cwd(), arg('out') ?? 'public/screenshots')
const ONLY = arg('only')?.split(',')
const NOT_A_SITE = /(^|\.)(npmjs\.com|github\.com)$/
const BAD_TITLE = /404|not found|application error|security checkpoint|just a moment|access denied/i

const targets = allProjects.flatMap((p) => {
  const url = p.links?.live
  if (!url || !/^https?:\/\//.test(url)) return []
  if (NOT_A_SITE.test(new URL(url).hostname)) return []
  if (ONLY && !ONLY.includes(p.id)) return []
  const mapped = PROJECT_SCREENSHOTS[p.id]
  return [{ id: p.id, url, file: mapped ? mapped.split('/').pop() : `${p.id}.webp` }] as {
    id: string
    url: string
    file: string
  }[]
})

async function dismissBanners(page: Page): Promise<void> {
  const names = /^(accept|decline|reject|allow|agree|got it|i understand|ok(ay)?$|dismiss)/i
  for (const role of ['button', 'link'] as const) {
    const el = page.getByRole(role, { name: names }).first()
    if (await el.isVisible().catch(() => false)) await el.click({ timeout: 1500 }).catch(() => {})
  }
}

async function main(): Promise<void> {
  mkdirSync(OUT_DIR, { recursive: true })
  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  })
  const failed: string[] = []
  let captured = 0

  const queue = [...targets]
  const worker = async (): Promise<void> => {
    for (let t = queue.shift(); t; t = queue.shift()) {
      const page = await context.newPage()
      try {
        const res = await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 30000 })
        await page.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {})
        await page.evaluate(() => document.fonts.ready)
        await dismissBanners(page)
        await page.waitForTimeout(2500)
        const status = res?.status() ?? 0
        const title = await page.title()
        const text = await page.evaluate(() => document.body?.innerText.trim().length ?? 0)
        if (status >= 400 || BAD_TITLE.test(title) || text < 40) {
          throw new Error(`status ${status}, title "${title}", ${text} chars of text`)
        }
        const png = await page.screenshot({ type: 'png' })
        await sharp(png).webp({ quality: 72, effort: 5 }).toFile(resolve(OUT_DIR, t.file))
        console.log(`OK    ${t.id} -> ${t.file}`)
        captured++
      } catch (err) {
        failed.push(`${t.id} (${t.url}): ${(err as Error).message.split('\n')[0]}`)
        console.log(`SKIP  ${t.id}`)
      } finally {
        await page.close()
      }
    }
  }
  await Promise.all(Array.from({ length: Number(arg("workers") ?? 4) }, () => worker()))
  await browser.close()

  console.log(`\n${captured} captured, ${failed.length} skipped (out: ${OUT_DIR})`)
  for (const f of failed) console.log(`  - ${f}`)
  if (!existsSync(OUT_DIR)) process.exitCode = 1
}

void main()
