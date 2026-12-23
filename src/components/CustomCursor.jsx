import { useEffect, useRef, useState } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'

function resolveCursorMeta(target) {
  if (!target || typeof target.closest !== 'function') {
    return { interactive: false, label: '', element: null, isTextInput: false }
  }

  const textField = target.closest('input, textarea, select')
  if (textField) {
    return { interactive: true, label: '', element: textField, isTextInput: true }
  }

  const labeledEl = target.closest('[data-cursor-label]')
  if (labeledEl) {
    return {
      interactive: true,
      label: labeledEl.getAttribute('data-cursor-label') ?? '',
      element: labeledEl,
      isTextInput: false,
    }
  }

  const actionEl = target.closest('a, button, [role="button"]')
  if (actionEl) {
    return {
      interactive: true,
      label: '',
      element: actionEl,
      isTextInput: false,
    }
  }

  return { interactive: false, label: '', element: null, isTextInput: false }
}

/**
 * Magnetic spotlight + adaptive pill-label cursor for fine desktop pointers.
 * Automatically disables on touch devices and when prefers-reduced-motion is active.
 */
export function CustomCursor() {
  const { prefersReducedMotion, hasFinePointer } = useScenePreferences()
  const enabled = hasFinePointer && !prefersReducedMotion

  const spotlightRef = useRef(null)
  const followerRef = useRef(null)
  const dotRef = useRef(null)

  const [cursorState, setCursorState] = useState({
    visible: false,
    interactive: false,
    pressed: false,
    isTextInput: false,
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
      spotX: -100,
      spotY: -100,
      initialized: false,
    }

    let rafId = 0

    const updateHoverState = (target) => {
      const meta = resolveCursorMeta(target)
      hoveredElementRef.current = meta.element
      setCursorState((prev) => {
        if (
          prev.interactive === meta.interactive &&
          prev.label === meta.label &&
          prev.isTextInput === meta.isTextInput
        ) {
          return prev
        }
        return {
          ...prev,
          interactive: meta.interactive,
          label: meta.label,
          isTextInput: meta.isTextInput,
        }
      })
    }

    const handlePointerMove = (event) => {
      pos.mouseX = event.clientX
      pos.mouseY = event.clientY

      if (!pos.initialized) {
        pos.ringX = event.clientX
        pos.ringY = event.clientY
        pos.spotX = event.clientX
        pos.spotY = event.clientY
        pos.initialized = true
      }

      setCursorState((prev) => (prev.visible ? prev : { ...prev, visible: true }))
      updateHoverState(event.target)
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

    const tick = () => {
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

      pos.ringX += (targetX - pos.ringX) * 0.2
      pos.ringY += (targetY - pos.ringY) * 0.2
      pos.spotX += (pos.mouseX - pos.spotX) * 0.1
      pos.spotY += (pos.mouseY - pos.spotY) * 0.1

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.mouseX}px, ${pos.mouseY}px, 0)`
      }
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${pos.ringX}px, ${pos.ringY}px, 0)`
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${pos.spotX}px, ${pos.spotY}px, 0)`
      }

      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('blur', handlePointerLeave)

    // Ensure keyboard focus or DOM changes don't leave stale hover elements
    const handleScroll = () => {
      if (pos.initialized) {
        const under = document.elementFromPoint(pos.mouseX, pos.mouseY)
        if (under) updateHoverState(under)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    rafId = window.requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.cancelAnimationFrame(rafId)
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

  const hasLabel = Boolean(cursorState.label) && !cursorState.isTextInput
  const visibilityClass = cursorState.visible ? 'opacity-100' : 'opacity-0'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Soft ambient spotlight halo */}
      <div
        ref={spotlightRef}
        className={`fixed left-0 top-0 -ml-36 -mt-36 h-72 w-72 rounded-full transition-opacity duration-300 ${visibilityClass}`}
        style={{
          background:
            'radial-gradient(circle, rgba(198, 255, 77, 0.085) 0%, rgba(198, 255, 77, 0.025) 38%, transparent 72%)',
        }}
      />

      {/* Magnetic ring / morphing label pill */}
      <div
        ref={followerRef}
        className={`fixed left-0 top-0 transition-opacity duration-150 ${visibilityClass}`}
      >
        <div
          className={[
            '-translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out flex items-center justify-center',
            hasLabel
              ? 'h-7 rounded-full border border-signal bg-signal px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-signal-ink shadow-[0_0_24px_rgba(198,255,77,0.38)]'
              : cursorState.isTextInput
                ? 'h-6 w-0.5 rounded-none bg-signal'
                : cursorState.interactive
                  ? 'h-11 w-11 rounded-full border border-signal bg-signal/12 shadow-[0_0_18px_rgba(198,255,77,0.2)]'
                  : 'h-7 w-7 rounded-full border border-ink/45 bg-transparent',
            cursorState.pressed && !cursorState.isTextInput ? 'scale-90' : 'scale-100',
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
          cursorState.visible && !hasLabel && !cursorState.isTextInput
            ? 'opacity-100'
            : 'opacity-0'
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
