import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Drives a native, horizontally scrolling, scroll-snapping list: touch swipe is the browser's own,
 * the buttons move one item (wrapping at both ends), and the position follows any kind of scroll.
 */
export function useScrollRail<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [position, setPosition] = useState({ first: 0, visible: 1 })

  useEffect(() => {
    const rail = ref.current
    if (!rail) return
    let frame = 0
    const measure = () => {
      frame = 0
      const items = [...rail.children] as HTMLElement[]
      const origin = items[0]?.offsetLeft ?? 0
      const start = rail.scrollLeft
      const end = start + rail.clientWidth
      // An item counts as visible when at least 90% of it is inside the rail.
      const shown = items.flatMap((item, index) => {
        const left = item.offsetLeft - origin
        const overlap = Math.min(end, left + item.offsetWidth) - Math.max(start, left)
        return overlap >= item.offsetWidth * 0.9 ? [index] : []
      })
      const first = shown[0]
      if (first !== undefined) setPosition({ first, visible: shown.length })
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure)
    }
    measure()
    rail.addEventListener('scroll', schedule, { passive: true })
    const resize = new ResizeObserver(schedule)
    resize.observe(rail)
    return () => {
      rail.removeEventListener('scroll', schedule)
      resize.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [])

  const step = useCallback((direction: 1 | -1) => {
    const rail = ref.current
    if (!rail) return
    const items = [...rail.children] as HTMLElement[]
    const origin = items[0]?.offsetLeft ?? 0
    const offsets = items.map((item) => item.offsetLeft - origin)
    const maxScroll = rail.scrollWidth - rail.clientWidth
    const current = rail.scrollLeft
    let target: number
    if (direction === 1) {
      target = current >= maxScroll - 2 ? 0 : (offsets.find((offset) => offset > current + 2) ?? maxScroll)
    } else {
      target = current <= 2 ? maxScroll : ([...offsets].reverse().find((offset) => offset < current - 2) ?? 0)
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    rail.scrollTo({ left: Math.min(target, maxScroll), behavior: reduced ? 'instant' : 'smooth' })
  }, [])

  return { ref, ...position, previous: () => step(-1), next: () => step(1) }
}
