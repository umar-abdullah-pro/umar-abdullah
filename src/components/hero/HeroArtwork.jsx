import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'
import { HeroSceneFallback } from '@/components/hero/HeroSceneFallback'

const HeroSceneCanvas = lazy(() => import('@/components/hero/HeroSceneCanvas'))

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

/**
 * Progressive-enhancement hero artwork container.
 * Uses WebGL + R3F on capable desktop viewports and renders a static editorial
 * SVG core when WebGL is unavailable, on compact mobile viewports, or when
 * prefers-reduced-motion is active.
 */
export function HeroArtwork() {
  const containerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)
  const { prefersReducedMotion, isCompactViewport, webglSupported } =
    useScenePreferences()

  useEffect(() => {
    const node = containerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setIsVisible(entry.isIntersecting)
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const shouldRender3D = webglSupported && !isCompactViewport && !prefersReducedMotion
  const staticFallback = (
    <HeroSceneFallback
      label={prefersReducedMotion ? 'REDUCED MOTION // CORE' : 'SYSTEM CORE // 01'}
    />
  )

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative aspect-square w-full max-w-[440px] lg:max-w-[500px] mx-auto"
    >
      {shouldRender3D ? (
        <SceneErrorBoundary fallback={staticFallback}>
          <Suspense fallback={staticFallback}>
            <div className="relative h-full w-full overflow-hidden rounded-lg border border-rule/75 bg-panel/35 backdrop-blur-xs">
              <HeroSceneCanvas
                reducedMotion={prefersReducedMotion}
                interactive={!isCompactViewport && !prefersReducedMotion}
                isVisible={isVisible}
              />
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted/75">
                <span>INTELLIGENCE CORE // 01</span>
                <span>INTERACTIVE 3D</span>
              </div>
            </div>
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        staticFallback
      )}
    </div>
  )
}
