import { lazy } from 'react'
import { HeroSceneFallback } from '@/components/hero/HeroSceneFallback'
import { SceneViewport } from '@/components/three/SceneViewport'

const HeroSceneCanvas = lazy(() => import('@/components/hero/HeroSceneCanvas'))

export function HeroArtwork() {
  return (
    <SceneViewport
      className="relative aspect-square w-full max-w-[440px] lg:max-w-[500px] mx-auto"
      renderFallback={({ prefersReducedMotion }) => (
        <HeroSceneFallback
          mode={prefersReducedMotion ? 'reduced-motion' : 'static'}
        />
      )}
      renderCanvas={({ isVisible }) => <HeroSceneCanvas isVisible={isVisible} />}
    />
  )
}
