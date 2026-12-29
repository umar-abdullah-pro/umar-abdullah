import { lazy, useMemo, useState } from 'react'
import { Layers, RotateCcw } from 'lucide-react'
import { SKILL_GROUPS } from '@/data/portfolio'
import { SceneViewport } from '@/components/three/SceneViewport'
import { SkillsFallback } from '@/components/skills/SkillsFallback'
import { useScenePreferences } from '@/hooks/useScenePreferences'
import { Reveal3D } from '@/components/motion/Reveal3D'

const SkillsSceneCanvas = lazy(() =>
  import('@/components/skills/SkillsSceneCanvas'),
)

function buildUniqueTechItems() {
  const map = new Map()
  for (const group of SKILL_GROUPS) {
    for (const item of group.items) {
      const existing = map.get(item)
      if (existing) {
        existing.categories.push(group.category)
      } else {
        map.set(item, {
          name: item,
          category: group.category,
          categories: [group.category],
        })
      }
    }
  }
  return Array.from(map.values())
}

export function SkillsSection({ scenesActive = true }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [dropSeed, setDropSeed] = useState(0)
  const [showListView, setShowListView] = useState(false)
  const { prefersReducedMotion, isCompactViewport, webglSupported } =
    useScenePreferences()

  const uniqueItems = useMemo(() => buildUniqueTechItems(), [])
  const canRender3D =
    webglSupported && !isCompactViewport && !prefersReducedMotion
  const showing3D = canRender3D && !showListView

  const categories = useMemo(
    () => ['All', ...SKILL_GROUPS.map((group) => group.category)],
    [],
  )

  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-rule py-16 sm:py-24">
      <div className="site-frame space-y-8">
        <Reveal3D className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
              04 // Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="font-display-editorial text-3xl font-bold uppercase text-ink sm:text-4xl lg:text-5xl"
            >
              Skills & Technologies
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              {SKILL_GROUPS.length} Core Areas
            </p>

            {canRender3D && (
              <div className="flex items-center gap-2">
                {!showListView && (
                  <button
                    type="button"
                    onClick={() => setDropSeed((s) => s + 1)}
                    data-cursor-label="DROP"
                    className="inline-flex items-center gap-1.5 rounded-xs border border-rule bg-panel/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-signal/60 hover:text-signal"
                  >
                    <RotateCcw className="size-3.5 text-signal" aria-hidden="true" />
                    <span>Re-drop</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowListView((v) => !v)}
                  data-cursor-label={showListView ? '3D VIEW' : 'LIST'}
                  className="inline-flex items-center gap-1.5 rounded-xs border border-rule bg-panel/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:border-signal/60 hover:text-ink"
                >
                  <Layers className="size-3.5 text-signal" aria-hidden="true" />
                  <span>{showListView ? '3D stack' : 'List view'}</span>
                </button>
              </div>
            )}
          </div>
        </Reveal3D>

        {/* Category filter chips */}
        <div
          role="group"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={[
                  'rounded-xs border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors',
                  isActive
                    ? 'border-signal bg-signal text-signal-ink font-semibold'
                    : 'border-rule bg-panel/75 text-ink-muted hover:border-signal/50 hover:text-ink',
                ].join(' ')}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Interactive 3D falling & stacking arena (falls back to clean grid on mobile/reduced-motion/list-view) */}
        <SceneViewport
          forceFallback={showListView}
          deferMount={!scenesActive}
          decorativeFallback={false}
          className={
            showing3D
              ? 'relative h-[500px] w-full overflow-hidden border-b border-rule/80 lg:h-[560px]'
              : 'w-full'
          }
          renderFallback={() => <SkillsFallback activeCategory={activeCategory} />}
          renderCanvas={({ isVisible, hasEntered }) => (
            <>
              <SkillsSceneCanvas
                items={uniqueItems}
                activeCategory={activeCategory}
                dropSeed={dropSeed}
                hasEntered={hasEntered}
                isVisible={isVisible}
              />
              <p className="pointer-events-none absolute top-2 right-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted/70">
                Sweep cursor or click tokens to scatter
              </p>
            </>
          )}
        />

        {/* Semantic skill list preserved for assistive technologies when 3D canvas is active */}
        {showing3D && (
          <div className="sr-only">
            <SkillsFallback activeCategory={activeCategory} />
          </div>
        )}
      </div>
    </section>
  )
}
