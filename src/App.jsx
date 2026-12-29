import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { ContactFooter } from '@/components/ContactFooter'
import { BackgroundScene } from '@/components/background/BackgroundScene'
import { CustomCursor } from '@/components/CustomCursor'
import { EntranceOverlay } from '@/components/entrance/EntranceOverlay'
import {
  PageTransitionShell,
  RouteTransition3D,
} from '@/components/motion/RouteTransition3D'
import { useScenePreferences } from '@/hooks/useScenePreferences'
import { HomePage } from '@/pages/HomePage'
import { ProjectDetailPage } from '@/pages/ProjectDetailPage'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const behavior = prefersReducedMotion ? 'auto' : 'smooth'

    if (hash) {
      const targetId = hash.slice(1)
      const element = document.getElementById(targetId)
      if (element && typeof element.scrollIntoView === 'function') {
        element.scrollIntoView({ behavior })
        return
      }
    }

    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname, hash])

  return null
}

export function AppRoutes() {
  const { prefersReducedMotion, webglSupported } = useScenePreferences()
  const initialDone = prefersReducedMotion || !webglSupported
  const [heroRevealed, setHeroRevealed] = useState(initialDone)
  const [introComplete, setIntroComplete] = useState(initialDone)

  const handleHeroReveal = useCallback(() => {
    setHeroRevealed(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
      <ScrollManager />
      <EntranceOverlay
        onHeroReveal={handleHeroReveal}
        onComplete={handleIntroComplete}
      />
      <RouteTransition3D />
      {introComplete && <BackgroundScene />}
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader isRevealed={heroRevealed} />
        <main id="main-content" className="flex-1">
          <PageTransitionShell>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    isRevealed={heroRevealed}
                    scenesActive={introComplete}
                  />
                }
              />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route
                path="*"
                element={
                  <HomePage
                    isRevealed={heroRevealed}
                    scenesActive={introComplete}
                  />
                }
              />
            </Routes>
          </PageTransitionShell>
        </main>
        <ContactFooter />
      </div>
    </div>
  )
}

export default AppRoutes
