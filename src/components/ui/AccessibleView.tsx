'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, ExternalLink, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { GitHubIcon } from '@/components/ui/SocialIcons'
import { galaxies } from '@/lib/galaxyData'
import { getHighlightReel } from '@/lib/highlightReel'
import { filterGalaxiesByCatalog } from '@/lib/proofLayer'
import { useViewStore } from '@/lib/store'

// Toggle button to switch between 3D and accessible view
// Made prominent for users who can't/won't use 3D
export function AccessibleViewToggle({
  isAccessibleMode,
  onToggle,
  autoEnabled: _autoEnabled = false,
}: {
  isAccessibleMode: boolean
  onToggle: () => void
  autoEnabled?: boolean
}) {
  const hasEntered = useViewStore((state) => state.hasEntered)
  const view = useViewStore((state) => state.view)
  const selectedGalaxy = useViewStore((state) => state.selectedGalaxy)

  const dockIntoNavZone = view === 'universe' && !selectedGalaxy && !isAccessibleMode

  // Hide before entrance (unless already in accessible mode)
  if (!hasEntered && !isAccessibleMode) return null

  return (
    <div
      className={`fixed flex-col items-end gap-2 transition-all duration-300 ${
        isAccessibleMode
          ? // In the list view the toggle sits in the top corner, above the sticky section
            // heading (which reserves room for it), instead of floating over the list.
            'z-50 flex top-4 right-4 lg:right-8'
          : dockIntoNavZone
            ? 'z-30 hidden'
            : 'z-30 flex bottom-56 left-4 lg:bottom-56 lg:left-auto lg:right-8'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className={`group flex items-center gap-2 rounded-lg border shadow-lg transition-all hover:scale-[1.02] hover:text-white ${dockIntoNavZone ? 'border-white/10 bg-black/44 px-3 py-2 text-sm text-white/70 hover:border-white/22 hover:bg-black/62 lg:border-white/20 lg:bg-black/72 lg:px-4 lg:py-3 lg:text-white/88' : 'border-white/20 bg-black/72 px-3 py-2.5 text-sm text-white/88 hover:border-white/35 hover:bg-black/88 lg:px-4 lg:py-3'}`}
        aria-label={
          isAccessibleMode ? 'Switch to 3D galaxy view' : 'Switch to accessible text list view'
        }
        title={
          isAccessibleMode ? 'Return to interactive 3D view' : 'View as simple text list (no 3D)'
        }
      >
        {isAccessibleMode ? (
          <>
            <Eye className="h-4 w-4 lg:h-5 lg:w-5" />
            <span className="hidden sm:inline">3D Galaxy View</span>
            <span className="sm:hidden">3D View</span>
          </>
        ) : (
          <>
            <EyeOff className="h-4 w-4 lg:h-5 lg:w-5" />
            <span className="hidden sm:inline">View as List</span>
            <span className="sm:hidden">List</span>
          </>
        )}
      </button>
    </div>
  )
}

// Full accessible view — proof catalog by default (matches /work)
export function AccessibleView() {
  const reduceMotion = useReducedMotion()
  const proofGalaxies = filterGalaxiesByCatalog(galaxies, 'proof')

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      {/* Not sticky: on phones it wraps to three lines, and stacked under the sticky
          section headings it covered the list. The section heading carries the context. */}
      <header className="bg-black border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">Elizabeth Stein</h1>
          {/* Right padding keeps the text clear of the fixed 3D toggle in the corner. */}
          <p className="pr-28 text-white/60 sm:pr-40">
            Full-stack engineer and designer. Every project, as a list.
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="max-w-6xl mx-auto px-4 py-6" aria-label="Galaxy sections">
        <h2 className="sr-only">Jump to section</h2>
        <div className="flex flex-wrap gap-2">
          {proofGalaxies.map((galaxy) => (
            <a
              key={galaxy.id}
              href={`#${galaxy.id}`}
              className="px-3 py-1.5 rounded-full text-sm border transition-colors"
              style={{
                borderColor: `${galaxy.color}50`,
                color: galaxy.color,
              }}
            >
              {galaxy.name}
              <span className="ml-1 text-white/60">({galaxy.projects.length})</span>
            </a>
          ))}
          <Link
            href="/work?view=all"
            className="px-3 py-1.5 rounded-full text-sm border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-colors"
          >
            Full catalog →
          </Link>
        </div>
      </nav>

      <section
        className="max-w-6xl mx-auto px-4 pb-6 border-b border-white/10"
        aria-labelledby="featured-case-studies-heading"
      >
        <h2 id="featured-case-studies-heading" className="text-sm font-semibold text-white/60 mb-3">
          Featured case studies
        </h2>
        <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2">
          {getHighlightReel().map((item) => (
            <li key={item.id}>
              <Link
                href={`/work/${item.id}`}
                className="text-purple-300 hover:text-purple-200 underline-offset-2 transition-colors"
              >
                <span className="font-medium">{item.title}</span>
                <span className="text-white/60 text-sm ml-2">{item.hook}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Projects by Galaxy */}
      <main className="max-w-6xl mx-auto px-4 pb-16">
        {proofGalaxies.map((galaxy) => (
          <section
            key={galaxy.id}
            id={galaxy.id}
            className="mb-16"
            aria-labelledby={`${galaxy.id}-heading`}
          >
            <div className="sticky top-0 z-30 bg-black py-4 mb-6 -mx-4 pl-4 pr-36 sm:pr-48 border-b border-white/5">
              <h2
                id={`${galaxy.id}-heading`}
                className="text-3xl font-bold flex items-center gap-3"
              >
                <span
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: galaxy.color }}
                  aria-hidden="true"
                />
                {galaxy.name}
              </h2>
              <p className="text-white/60 mt-1">{galaxy.description}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galaxy.projects.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: Math.min(index % 3, 2) * 0.05 }}
                  className="group p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-lg group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-white/70 mb-3 line-clamp-2">{project.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs rounded bg-white/10 text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-0.5 text-xs text-white/60">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                    <Link
                      href={`/work/${project.id}`}
                      className="flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors"
                    >
                      Details <ChevronRight className="w-3 h-3" />
                    </Link>
                    {project.links?.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Live
                      </a>
                    )}
                    {project.links?.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors"
                      >
                        <GitHubIcon className="w-3 h-3" />
                        Code
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-white/60 text-sm">
          <p>
            Total: {galaxies.reduce((acc, g) => acc + g.projects.length, 0)} projects across{' '}
            {galaxies.length} categories
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/work" className="hover:text-white transition-colors">
              All Work
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Detect if device is low-end or mobile with poor performance
function isLowEndDevice(): boolean {
  if (typeof window === 'undefined') return false

  // Check hardware concurrency (CPU cores)
  const cores = navigator.hardwareConcurrency || 4
  if (cores < 4) return true

  // Check device memory (if available)
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  if (memory && memory < 4) return true

  // Check if mobile with small screen (likely budget phone)
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )
  const isSmallScreen = window.innerWidth < 768

  // Check connection quality (if available)
  const connection = (
    navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }
  ).connection
  if (connection) {
    // Save data mode or slow connection
    if (connection.saveData) return true
    if (connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g') return true
  }

  // Any mobile UA at phone width (≤640px) defaults to accessible view —
  // recruiters disproportionately land on phones and the 3D scene punishes battery + bandwidth.
  if (isMobile && window.innerWidth <= 640) return true

  // Mobile + small screen suggests budget device
  if (isMobile && isSmallScreen && cores <= 4) return true

  return false
}

// Hook to manage accessible view preference
export function useAccessibleView() {
  const [isAccessibleMode, setIsAccessibleMode] = useState(false)
  const [autoEnabled, setAutoEnabled] = useState(false)

  useEffect(() => {
    // Check localStorage preference first (user choice takes priority)
    const stored = localStorage.getItem('accessible-view')
    if (stored === 'true') {
      setIsAccessibleMode(true)
      return
    }
    if (stored === 'false') {
      // User explicitly chose 3D mode, respect that
      setIsAccessibleMode(false)
      return
    }

    // No stored preference - check device capabilities
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lowEnd = isLowEndDevice()

    if (prefersReducedMotion || lowEnd) {
      // Auto-enable accessible view for better experience
      setIsAccessibleMode(true)
      setAutoEnabled(true)
    }
  }, [])

  const toggle = () => {
    const newValue = !isAccessibleMode
    setIsAccessibleMode(newValue)
    setAutoEnabled(false) // User made explicit choice
    localStorage.setItem('accessible-view', String(newValue))
  }

  return { isAccessibleMode, toggle, autoEnabled }
}
