import { useEffect, useRef, useState } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'

function resolveCursorMeta(target) {
  if (!target || typeof target.closest !== 'function') {
    return { interactive: false, label: '', element: null }
  }

  const labeledEl = target.closest('[data-cursor-label]')
  if (labeledEl) {
    return {
      interactive: true,
      label: labeledEl.getAttribute('data-cursor-label') ?? '',
      element: labeledEl,
    }
  }

  const actionEl = target.closest('a, button, [role="button"]')
  if (actionEl) {
    return {
      interactive: true,
      label: '',
      element: actionEl,
    }
  }

  return { interactive: false, label: '', element: null }
}

/**
 * Magnetic precision ring + adaptive pill-label cursor for fine desktop pointers.
 * Automatically disables on touch devices and when prefers-reduced-motion is active.
 */
export function CustomCursor() {
  const { prefersReducedMotion, hasFinePointer } = useScenePreferences()
  const enabled = hasFinePointer && !prefersReducedMotion

  const followerRef = useRef(null)
  const dotRef = useRef(null)

  const [cursorState, setCursorState] = useState({
    visible: false,
    interactive: false,
    pressed: false,
    label: '',
  })

  const hoveredElementRef = useRef(null)

  useEffect(() => {
    if (!enabled || typeof document === 'undefined') {
      document.documentElement.classList.remove('custom-cursor-active')
      return
    }

    document.documentElement.classList.add('custom-cursor-active')

    const pos = {
      mouseX: -100,
      mouseY: -100,
      ringX: -100,
      ringY: -100,
      initialized: false,
    }

    let rafId = 0

    const tick = () => {
      rafId = 0
      if (!pos.initialized) {
        return
      }

      let targetX = pos.mouseX
      let targetY = pos.mouseY

      // Subtle magnetic pull toward compact buttons/links (not large cards)
      const hoveredEl = hoveredElementRef.current
      if (hoveredEl && typeof hoveredEl.getBoundingClientRect === 'function') {
        const rect = hoveredEl.getBoundingClientRect()
        if (rect.width > 0 && rect.width <= 260 && rect.height <= 90) {
          const centerX = rect.left + rect.width / 2
          const centerY = rect.top + rect.height / 2
          const pullX = Math.max(-10, Math.min(10, (centerX - pos.mouseX) * 0.22))
          const pullY = Math.max(-8, Math.min(8, (centerY - pos.mouseY) * 0.22))
          targetX += pullX
          targetY += pullY
        }
      }

      pos.ringX += (targetX - pos.ringX) * 0.22
      pos.ringY += (targetY - pos.ringY) * 0.22

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.mouseX}px, ${pos.mouseY}px, 0)`
      }
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${pos.ringX}px, ${pos.ringY}px, 0)`
      }

      const settled =
        Math.abs(targetX - pos.ringX) < 0.15 &&
        Math.abs(targetY - pos.ringY) < 0.15

      if (!settled) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const ensureTicking = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const updateHoverState = (target) => {
      const meta = resolveCursorMeta(target)
      hoveredElementRef.current = meta.element
      setCursorState((prev) => {
        if (
          prev.interactive === meta.interactive &&
          prev.label === meta.label
        ) {
          return prev
        }
        return {
          ...prev,
          interactive: meta.interactive,
          label: meta.label,
        }
      })
    }

    const handlePointerMove = (event) => {
      pos.mouseX = event.clientX
      pos.mouseY = event.clientY

      if (!pos.initialized) {
        pos.ringX = event.clientX
        pos.ringY = event.clientY
        pos.initialized = true
      }

      setCursorState((prev) => (prev.visible ? prev : { ...prev, visible: true }))
      updateHoverState(event.target)
      ensureTicking()
    }

    const handlePointerDown = () => {
      setCursorState((prev) => (prev.pressed ? prev : { ...prev, pressed: true }))
    }

    const handlePointerUp = () => {
      setCursorState((prev) => (!prev.pressed ? prev : { ...prev, pressed: false }))
    }

    const handlePointerLeave = () => {
      hoveredElementRef.current = null
      setCursorState((prev) =>
        !prev.visible
          ? prev
          : { ...prev, visible: false, interactive: false, pressed: false, label: '' },
      )
    }

    const handleScroll = () => {
      if (pos.initialized) {
        const under = document.elementFromPoint(pos.mouseX, pos.mouseY)
        if (under) updateHoverState(under)
        ensureTicking()
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('blur', handlePointerLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('blur', handlePointerLeave)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  const hasLabel = Boolean(cursorState.label)
  const visibilityClass = cursorState.visible ? 'opacity-100' : 'opacity-0'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Magnetic ring / morphing label pill */}
      <div
        ref={followerRef}
        className={`fixed left-0 top-0 transition-opacity duration-150 ${visibilityClass}`}
      >
        <div
          className={[
            '-translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out flex items-center justify-center',
            hasLabel
              ? 'h-7 rounded-full border border-signal bg-signal px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-signal-ink shadow-[0_0_16px_rgba(198,255,77,0.3)]'
              : cursorState.interactive
                ? 'h-10 w-10 rounded-full border border-signal bg-signal/10'
                : 'h-7 w-7 rounded-full border border-ink/45 bg-transparent',
            cursorState.pressed ? 'scale-90' : 'scale-100',
          ].join(' ')}
        >
          {hasLabel ? (
            <span className="whitespace-nowrap">{cursorState.label}</span>
          ) : null}
        </div>
      </div>

      {/* Exact zero-lag precision center dot (hidden when pill label shows) */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 transition-opacity duration-100 ${
          cursorState.visible && !hasLabel ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={[
            '-translate-x-1/2 -translate-y-1/2 rounded-full bg-signal transition-transform duration-150',
            cursorState.interactive ? 'h-1.5 w-1.5' : 'h-2 w-2',
            cursorState.pressed ? 'scale-75' : 'scale-100',
          ].join(' ')}
        />
      </div>
    </div>
  )
}
