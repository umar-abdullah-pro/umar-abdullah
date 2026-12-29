import { Component, Suspense, useEffect, useRef, useState } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'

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
 * Progressive-enhancement viewport wrapper for floating 3D scenes.
 * Handles WebGL/viewport/reduced-motion gating, error boundaries, Suspense
 * fallback, and offscreen IntersectionObserver pausing without visual framing.
 */
export function SceneViewport({
  className,
  renderFallback,
  renderCanvas,
  forceFallback = false,
  decorativeFallback = true,
  allowCompact = false,
  deferMount = false,
}) {
  const containerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)
  const [hasEntered, setHasEntered] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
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
          if (entry.isIntersecting) {
            setHasEntered(true)
          }
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const shouldRender3D =
    !deferMount &&
    !forceFallback &&
    webglSupported &&
    (allowCompact || !isCompactViewport) &&
    !prefersReducedMotion
  const fallbackNode = renderFallback({ prefersReducedMotion })

  const isHidden = shouldRender3D || decorativeFallback

  return (
    <div
      ref={containerRef}
      aria-hidden={isHidden ? 'true' : undefined}
      className={className}
    >
      {shouldRender3D ? (
        <SceneErrorBoundary fallback={fallbackNode}>
          <Suspense fallback={fallbackNode}>
            <div className="relative h-full w-full">
              {renderCanvas({ isVisible, hasEntered })}
            </div>
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        fallbackNode
      )}
    </div>
  )
}
