import { useEffect, useState } from 'react'
import { isWebGLAvailable } from '@/lib/webgl'

function matchMediaSafe(query) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(query).matches
}

export function useScenePreferences() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    matchMediaSafe('(prefers-reduced-motion: reduce)'),
  )
  const [isCompactViewport, setIsCompactViewport] = useState(() =>
    matchMediaSafe('(max-width: 767px)'),
  )
  const [hasFinePointer, setHasFinePointer] = useState(() =>
    matchMediaSafe('(pointer: fine) and (hover: hover)'),
  )
  const [webglSupported] = useState(() => isWebGLAvailable())

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const viewportQuery = window.matchMedia('(max-width: 767px)')
    const pointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)')

    const handleMotionChange = (event) => {
      setPrefersReducedMotion(event.matches)
    }

    const handleViewportChange = (event) => {
      setIsCompactViewport(event.matches)
    }

    const handlePointerChange = (event) => {
      setHasFinePointer(event.matches)
    }

    motionQuery.addEventListener('change', handleMotionChange)
    viewportQuery.addEventListener('change', handleViewportChange)
    pointerQuery.addEventListener('change', handlePointerChange)

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange)
      viewportQuery.removeEventListener('change', handleViewportChange)
      pointerQuery.removeEventListener('change', handlePointerChange)
    }
  }, [])

  return {
    prefersReducedMotion,
    isCompactViewport,
    hasFinePointer,
    webglSupported,
  }
}
