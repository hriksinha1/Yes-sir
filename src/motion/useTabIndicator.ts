import { useEffect, useRef, type RefObject } from 'react'
import { loadMotion, prefersReducedMotion } from './page-motion'

type Target = { x: number; y: number; scaleX: number }

function measure(list: HTMLElement): Target | null {
  const tab = list.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
  if (!tab || list.clientWidth === 0) return null
  return { x: tab.offsetLeft, y: tab.offsetTop + tab.offsetHeight - 1, scaleX: tab.offsetWidth / list.clientWidth }
}

/**
 * One gold bar under the selected tab that glides to the next one, in a column or a grid.
 * Until it is placed, each tab's own CSS underline does the job (and still does without JS).
 */
export function useTabIndicator(
  list: RefObject<HTMLElement | null>,
  indicator: RefObject<HTMLElement | null>,
  active: string,
) {
  const placed = useRef(false)

  // Selection changes glide.
  useEffect(() => {
    const listElement = list.current
    const bar = indicator.current
    if (!listElement || !bar) return
    let cancelled = false
    loadMotion()
      .then(({ animate }) => {
        const to = cancelled ? null : measure(listElement)
        if (!to) return
        const glide = placed.current && !prefersReducedMotion()
        animate(bar, to, glide ? { type: 'spring', bounce: 0, visualDuration: 0.35 } : { duration: 0 })
        placed.current = true
        listElement.classList.add('service-list--glide')
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [list, indicator, active])

  // Layout changes (a column beside the photo, a two-column grid on phones) move it at once.
  useEffect(() => {
    const listElement = list.current
    const bar = indicator.current
    if (!listElement || !bar) return
    let width = listElement.clientWidth
    let height = listElement.clientHeight
    const observer = new ResizeObserver(() => {
      if (!placed.current) return
      if (listElement.clientWidth === width && listElement.clientHeight === height) return
      width = listElement.clientWidth
      height = listElement.clientHeight
      const to = measure(listElement)
      if (to) void loadMotion().then(({ animate }) => animate(bar, to, { duration: 0 }))
    })
    observer.observe(listElement)
    return () => observer.disconnect()
  }, [list, indicator])
}
