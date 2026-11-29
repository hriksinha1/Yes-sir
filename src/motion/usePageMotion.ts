import { useEffect } from 'react'
import { loadMotion, setupPageMotion } from './page-motion'

/** Starts the page's scroll motion once React has hydrated the prerendered markup. */
export function usePageMotion() {
  useEffect(() => {
    let cancelled = false
    let cleanup: (() => void) | undefined
    loadMotion()
      .then((motion) => {
        if (!cancelled) cleanup = setupPageMotion(motion)
      })
      .catch(() => {
        // Motion failed to load: the page is already complete without it.
      })
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])
}
