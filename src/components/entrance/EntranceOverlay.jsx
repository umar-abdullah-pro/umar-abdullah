import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'
import { PROFILE } from '@/data/portfolio'

const EntranceSceneCanvas = lazy(() =>
  import('@/components/entrance/EntranceSceneCanvas'),
)

const INTRO_DURATION_MS = 2350
const HERO_REVEAL_AT = 0.68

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
 * High-craft 3D portal warp & core ignition entrance sequence.
 * Automatically disables for reduced-motion or non-WebGL environments,
 * triggers hero materialization mid-portal-open, and cleanly unmounts once done.
 */
export function EntranceOverlay({ onHeroReveal, onComplete }) {
  const { prefersReducedMotion, isCompactViewport, webglSupported } =
    useScenePreferences()

  const shouldAnimate = !prefersReducedMotion && webglSupported
  const [dismissed, setDismissed] = useState(() => !shouldAnimate)
  const [percent, setPercent] = useState(0)
  const [isClosing, setIsClosing] = useState(false)

  const progressRef = useRef(0)
  const heroRevealedRef = useRef(false)
  const finishedRef = useRef(false)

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

  useEffect(() => {
    if (!shouldAnimate) {
      triggerHeroReveal()
      onComplete?.()
      return
    }

    let rafId = 0
    const start = performance.now()
    const duration = isCompactViewport ? 1250 : INTRO_DURATION_MS

    const tick = (now) => {
      if (finishedRef.current) return
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      progressRef.current = progress

      const nextPct = Math.min(100, Math.round(Math.min(progress / 0.72, 1) * 100))
      setPercent((prev) => (prev === nextPct ? prev : nextPct))

      if (progress >= HERO_REVEAL_AT) {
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
  }, [shouldAnimate, isCompactViewport, finishImmediately, triggerHeroReveal, onComplete])

  if (dismissed || !shouldAnimate) {
    return null
  }

  return (
    <div
      data-testid="entrance-overlay"
      role="presentation"
      className={[
        'fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden bg-canvas transition-all duration-700 ease-out',
        isClosing ? 'pointer-events-none opacity-0 scale-[1.06]' : 'opacity-100 scale-100',
      ].join(' ')}
    >
      {/* 3D Portal Tunnel Canvas (desktop) or crisp CSS 3D fallback (compact mobile) */}
      <div className="pointer-events-none absolute inset-0">
        {!isCompactViewport ? (
          <EntranceErrorBoundary>
            <Suspense fallback={null}>
              <EntranceSceneCanvas progressRef={progressRef} />
            </Suspense>
          </EntranceErrorBoundary>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-36 w-36 animate-ping rounded-full border border-signal/50" />
          </div>
        )}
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
          className="rounded-xs border border-rule bg-panel/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted backdrop-blur-sm transition-colors hover:border-signal/70 hover:text-signal"
        >
          Skip [Esc]
        </button>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 flex flex-col gap-3 px-6 pb-6 sm:px-10 sm:pb-8">
        <div className="flex items-end justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span className="text-signal">
            {percent < 100 ? 'INITIALIZING // 3D CORE' : 'SIGNAL // LOCKED'}
          </span>
          <span className="text-xl font-semibold tabular-nums text-ink sm:text-2xl">
            {String(percent).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-px w-full overflow-hidden bg-rule/80">
          <div
            className="h-full bg-signal transition-[width] duration-75 ease-linear"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  )
}
