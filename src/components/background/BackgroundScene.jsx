import { Component, Suspense, lazy, useEffect, useState } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'
import { BackgroundFallback } from '@/components/background/BackgroundFallback'

const BackgroundSceneCanvas = lazy(() =>
  import('@/components/background/BackgroundSceneCanvas'),
)

class BackgroundErrorBoundary extends Component {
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
 * Full-viewport hidden code-structure 3D layer that reveals and bulges outward
 * wherever the cursor moves, falling back cleanly on compact viewports,
 * reduced motion, or missing WebGL.
 */
export function BackgroundScene() {
  const { prefersReducedMotion, isCompactViewport, webglSupported } =
    useScenePreferences()
  const [isTabActive, setIsTabActive] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden,
  )

  useEffect(() => {
    if (typeof document === 'undefined') return
    const handleVisibility = () => setIsTabActive(!document.hidden)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  const shouldRender3D =
    webglSupported && !isCompactViewport && !prefersReducedMotion

  if (!shouldRender3D) {
    return <BackgroundFallback />
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <BackgroundErrorBoundary fallback={<BackgroundFallback />}>
        <Suspense fallback={<BackgroundFallback />}>
          <BackgroundSceneCanvas reducedMotion={!isTabActive || prefersReducedMotion} />
        </Suspense>
      </BackgroundErrorBoundary>
    </div>
  )
}
