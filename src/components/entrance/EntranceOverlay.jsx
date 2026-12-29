import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'
import { PROFILE } from '@/data/portfolio'

const EntranceSceneCanvas = lazy(() =>
  import('@/components/entrance/EntranceSceneCanvas'),
)

const INTRO_DURATION_MS = 2300
const HERO_REVEAL_AT = 0.68
const SCENE_WARMUP_TIMEOUT_MS = 650

class EntranceErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return null
    }
    return this.props.children
  }
}

/**
 * High-craft 3D portal warp & core ignition entrance sequence for desktop and mobile.
 * Waits for WebGL scene compilation before running the timeline, updates HUD via refs
 * (zero 60fps React re-renders), and unmounts completely once finished.
 */
export function EntranceOverlay({ onHeroReveal, onComplete }) {
  const { prefersReducedMotion, isCompactViewport, webglSupported } =
    useScenePreferences()

  const shouldAnimate = !prefersReducedMotion && webglSupported
  const [dismissed, setDismissed] = useState(() => !shouldAnimate)
  const [isClosing, setIsClosing] = useState(false)

  const progressRef = useRef(0)
  const sceneReadyRef = useRef(false)
  const startTimeRef = useRef(0)
  const heroRevealedRef = useRef(false)
  const finishedRef = useRef(false)

  const statusTextRef = useRef(null)
  const percentTextRef = useRef(null)
  const barFillRef = useRef(null)

  const triggerHeroReveal = useCallback(() => {
    if (!heroRevealedRef.current) {
      heroRevealedRef.current = true
      onHeroReveal?.()
    }
  }, [onHeroReveal])

  const finishImmediately = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    triggerHeroReveal()
    setIsClosing(true)
    setDismissed(true)
    onComplete?.()
  }, [onComplete, triggerHeroReveal])

  const handleSceneReady = useCallback(() => {
    if (!sceneReadyRef.current) {
      sceneReadyRef.current = true
      startTimeRef.current = performance.now()
    }
  }, [])

  useEffect(() => {
    if (!shouldAnimate) {
      triggerHeroReveal()
      onComplete?.()
      return
    }

    let rafId = 0
    const mountedAt = performance.now()

    const tick = (now) => {
      if (finishedRef.current) return

      // Wait briefly for Three.js shader warmup so frame 0 starts smoothly without jumps
      if (!sceneReadyRef.current) {
        if (now - mountedAt >= SCENE_WARMUP_TIMEOUT_MS) {
          sceneReadyRef.current = true
          startTimeRef.current = now
        } else {
          rafId = window.requestAnimationFrame(tick)
          return
        }
      }

      const elapsed = now - startTimeRef.current
      const progress = Math.min(elapsed / INTRO_DURATION_MS, 1)
      progressRef.current = progress

      const pct = Math.min(100, Math.round(Math.min(progress / 0.68, 1) * 100))

      // Mutate HUD DOM directly via refs to eliminate React re-render stutter
      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${String(pct).padStart(3, '0')}%`
      }
      if (barFillRef.current) {
        barFillRef.current.style.transform = `scaleX(${pct / 100})`
      }
      if (statusTextRef.current) {
        const nextStatus = pct < 100 ? 'INITIALIZING // 3D CORE' : 'SIGNAL // LOCKED'
        if (statusTextRef.current.textContent !== nextStatus) {
          statusTextRef.current.textContent = nextStatus
        }
      }

      if (progress >= HERO_REVEAL_AT && !heroRevealedRef.current) {
        setIsClosing(true)
        triggerHeroReveal()
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        finishImmediately()
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === ' ' || event.key === 'Enter') {
        finishImmediately()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [shouldAnimate, finishImmediately, triggerHeroReveal, onComplete])

  if (dismissed || !shouldAnimate) {
    return null
  }

  return (
    <div
      data-testid="entrance-overlay"
      role="presentation"
      className={[
        'fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden bg-canvas will-change-[opacity,transform] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
        isClosing ? 'pointer-events-none opacity-0 scale-[1.05]' : 'opacity-100 scale-100',
      ].join(' ')}
    >
      {/* 3D Portal Tunnel Canvas on both desktop and mobile */}
      <div className="pointer-events-none absolute inset-0">
        <EntranceErrorBoundary>
          <Suspense fallback={null}>
            <EntranceSceneCanvas
              progressRef={progressRef}
              isMobile={isCompactViewport}
              onReady={handleSceneReady}
            />
          </Suspense>
        </EntranceErrorBoundary>
      </div>

      {/* Top HUD bar */}
      <div className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="inline-flex items-center gap-3">
          <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-xs border border-rule bg-panel/90 font-mono text-[10px] font-semibold tracking-[0.08em] text-signal">
            <span className="absolute -left-px -top-px h-1.5 w-1.5 border-l border-t border-signal" />
            <span className="absolute -bottom-px -right-px h-1.5 w-1.5 border-b border-r border-signal" />
            UA
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            {PROFILE.name}
          </span>
        </div>

        <button
          type="button"
          onClick={finishImmediately}
          data-cursor-label="SKIP"
          className="rounded-xs border border-rule bg-panel/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-signal/70 hover:text-signal"
        >
          Skip [Esc]
        </button>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 flex flex-col gap-3 px-6 pb-6 sm:px-10 sm:pb-8">
        <div className="flex items-end justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span ref={statusTextRef} className="text-signal">
            INITIALIZING // 3D CORE
          </span>
          <span
            ref={percentTextRef}
            className="text-xl font-semibold tabular-nums text-ink sm:text-2xl"
          >
            000%
          </span>
        </div>
        <div className="h-px w-full overflow-hidden bg-rule/80">
          <div
            ref={barFillRef}
            className="h-full w-full origin-left bg-signal will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  )
}
