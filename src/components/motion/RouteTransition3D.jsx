import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getProjectBySlug } from '@/data/portfolio'
import { useScenePreferences } from '@/hooks/useScenePreferences'

function getRouteBadge(pathname) {
  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '')
    const project = getProjectBySlug(slug)
    return project ? `CASE ${project.index} // ${project.title.toUpperCase()}` : 'CASE STUDY'
  }
  return 'PORTFOLIO // HOME'
}

/**
 * Non-blocking GPU-composited 3D perspective sweep displayed when navigating
 * between portfolio routes (Home <-> Project Case Studies).
 */
export function RouteTransition3D() {
  const { pathname } = useLocation()
  const { prefersReducedMotion } = useScenePreferences()
  const prevPathnameRef = useRef(pathname)
  const [sweep, setSweep] = useState(null)

  useEffect(() => {
    if (prevPathnameRef.current === pathname) {
      return
    }
    prevPathnameRef.current = pathname

    if (prefersReducedMotion) {
      return
    }

    let timer = 0
    const raf = window.requestAnimationFrame(() => {
      const id = Date.now()
      setSweep({ id, label: getRouteBadge(pathname) })

      timer = window.setTimeout(() => {
        setSweep((current) => (current?.id === id ? null : current))
      }, 560)
    })

    return () => {
      window.cancelAnimationFrame(raf)
      if (timer) window.clearTimeout(timer)
    }
  }, [pathname, prefersReducedMotion])

  if (!sweep || prefersReducedMotion) {
    return null
  }

  return (
    <div
      key={sweep.id}
      aria-hidden="true"
      data-testid="route-transition-3d"
      className="route-sweep-3d pointer-events-none fixed inset-0 z-[80] flex items-center justify-center overflow-hidden"
    >
      <div className="route-sweep-panel relative flex h-full w-full items-center justify-center border-x border-signal/35 bg-canvas/92 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]">
          <span className="text-[10px] text-signal">[ NAVIGATING ]</span>
          <span className="text-ink">{sweep.label}</span>
        </div>
      </div>
    </div>
  )
}

/**
 * Applies a crisp 3D depth-entry transition whenever navigating between routes.
 */
export function PageTransitionShell({ children }) {
  const { pathname } = useLocation()
  const { prefersReducedMotion } = useScenePreferences()
  const initialPathRef = useRef(pathname)
  const hasNavigatedRef = useRef(false)

  if (pathname !== initialPathRef.current) {
    hasNavigatedRef.current = true
  }

  const animateEntry = hasNavigatedRef.current && !prefersReducedMotion

  return (
    <div
      key={pathname}
      className={animateEntry ? 'page-enter-3d flex-1' : 'flex-1'}
    >
      {children}
    </div>
  )
}
