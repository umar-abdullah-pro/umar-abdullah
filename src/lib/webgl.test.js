import { describe, expect, it, vi } from 'vitest'
import { isWebGLAvailable } from '@/lib/webgl'

describe('isWebGLAvailable', () => {
  it('returns false when canvas contexts are unavailable', () => {
    const getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(null)

    try {
      expect(isWebGLAvailable()).toBe(false)
    } finally {
      getContextSpy.mockRestore()
    }
  })

  it('returns false safely if context lookup throws', () => {
    const getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockImplementation(() => {
        throw new Error('Context disabled')
      })

    try {
      expect(isWebGLAvailable()).toBe(false)
    } finally {
      getContextSpy.mockRestore()
    }
  })
})
