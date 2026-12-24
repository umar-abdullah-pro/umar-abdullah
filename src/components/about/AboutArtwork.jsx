import { lazy } from 'react'
import { AboutSceneFallback } from '@/components/about/AboutSceneFallback'
import { SceneViewport } from '@/components/three/SceneViewport'

const AboutSceneCanvas = lazy(() => import('@/components/about/AboutSceneCanvas'))

export function AboutArtwork() {
  return (
    <SceneViewport
      className="relative aspect-square w-full max-w-[360px] lg:max-w-[420px] mx-auto"
      renderFallback={({ prefersReducedMotion }) => (
        <AboutSceneFallback
          mode={prefersReducedMotion ? 'reduced-motion' : 'static'}
        />
      )}
      renderCanvas={({ isVisible }) => <AboutSceneCanvas isVisible={isVisible} />}
    />
  )
}
