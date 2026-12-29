import { useEffect, useRef } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'

/**
 * Interactive 3D perspective tilt + subtle scroll-pitch wrapper.
 * Mutates DOM transform directly at 60fps with zero React re-renders.
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 8,
  scrollTilt = true,
}) {
  const cardRef = useRef(null)
  const glareRef = useRef(null)
  const { prefersReducedMotion, hasFinePointer } = useScenePreferences()

  useEffect(() => {
    const node = cardRef.current
    if (!node || prefersReducedMotion) return

    const state = {
      targetRx: 0,
      targetRy: 0,
      scrollRx: 0,
      currentRx: 0,
      currentRy: 0,
      glareX: 50,
      glareY: 50,
      hovering: false,
      rafId: 0,
    }

    const renderFrame = () => {
      state.rafId = 0
      const goalRx = state.hovering ? state.targetRx : state.scrollRx
      const goalRy = state.hovering ? state.targetRy : 0

      state.currentRx += (goalRx - state.currentRx) * 0.14
      state.currentRy += (goalRy - state.currentRy) * 0.14

      const lift = state.hovering ? 12 : 0
      node.style.transform = `perspective(1000px) rotateX(${state.currentRx.toFixed(2)}deg) rotateY(${state.currentRy.toFixed(2)}deg) translate3d(0, 0, ${lift}px)`

      if (glareRef.current) {
        glareRef.current.style.opacity = state.hovering ? '1' : '0'
        glareRef.current.style.background = `radial-gradient(circle at ${state.glareX}% ${state.glareY}%, rgba(198, 255, 77, 0.14) 0%, rgba(244, 245, 240, 0.04) 35%, transparent 70%)`
      }

      const settled =
        Math.abs(goalRx - state.currentRx) < 0.05 &&
        Math.abs(goalRy - state.currentRy) < 0.05

      if (!settled) {
        state.rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    const schedule = () => {
      if (!state.rafId) {
        state.rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    const handlePointerMove = (event) => {
      if (!hasFinePointer) return
      const rect = node.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = (event.clientX - rect.left) / rect.width
      const ny = (event.clientY - rect.top) / rect.height

      state.hovering = true
      state.targetRy = (nx - 0.5) * (maxTilt * 2)
      state.targetRx = -(ny - 0.5) * (maxTilt * 1.6)
      state.glareX = Math.round(nx * 100)
      state.glareY = Math.round(ny * 100)
      schedule()
    }

    const handlePointerLeave = () => {
      state.hovering = false
      state.targetRx = 0
      state.targetRy = 0
      schedule()
    }

    const handleScroll = () => {
      if (!scrollTilt) return
      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight || 800
      if (rect.bottom < -120 || rect.top > vh + 120) return
      const centerRatio = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.65)
      state.scrollRx = Math.max(-5, Math.min(5, centerRatio * -4.2))
      schedule()
    }

    node.addEventListener('pointermove', handlePointerMove, { passive: true })
    node.addEventListener('pointerleave', handlePointerLeave)
    if (scrollTilt) {
      window.addEventListener('scroll', handleScroll, { passive: true })
      handleScroll()
    }

    return () => {
      if (state.rafId) window.cancelAnimationFrame(state.rafId)
      node.removeEventListener('pointermove', handlePointerMove)
      node.removeEventListener('pointerleave', handlePointerLeave)
      if (scrollTilt) {
        window.removeEventListener('scroll', handleScroll)
      }
    }
  }, [prefersReducedMotion, hasFinePointer, maxTilt, scrollTilt])

  return (
    <div
      ref={cardRef}
      className={`relative will-change-transform ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
      {!prefersReducedMotion && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 rounded-lg opacity-0 transition-opacity duration-200"
        />
      )}
    </div>
  )
}
