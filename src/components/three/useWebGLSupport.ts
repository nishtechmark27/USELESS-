import { useState } from 'react'

let cachedWebGLSupport: boolean | null = null

export function checkWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false
  if (cachedWebGLSupport !== null) return cachedWebGLSupport

  try {
    const canvas = document.createElement('canvas')
    const gl =
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))

    cachedWebGLSupport = Boolean(gl)

    // Immediately release the one-time probe context so we never consume a browser WebGL slot
    if (gl && 'getExtension' in gl) {
      const loseExt = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')
      loseExt?.loseContext()
    }
    return cachedWebGLSupport
  } catch {
    cachedWebGLSupport = false
    return false
  }
}

export function useWebGLSupport(): boolean {
  const [supported] = useState<boolean>(() => checkWebGLAvailable())
  return supported
}
