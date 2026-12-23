import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { ContactFooter } from '@/components/ContactFooter'
import { BackgroundScene } from '@/components/background/BackgroundScene'
import { CustomCursor } from '@/components/CustomCursor'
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
  return (
    <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
      <ScrollManager />
      <BackgroundScene />
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <ContactFooter />
      </div>
    </div>
  )
}

export default AppRoutes
