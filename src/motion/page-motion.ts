/*
 * The page's scroll motion, wired once after hydration from data attributes in the markup.
 *
 *   data-reveal            the element rises into place when it scrolls into view
 *   data-reveal="group"    its children rise in turn (a short stagger)
 *   data-reveal="slide"    its children slide in from the right in turn (the review rail)
 *   data-reveal="develop"  a photograph frame opens from the top, its picture settling
 *   data-reveal="rule"     a hairline draws from the left
 *   data-parallax          photographs inside drift a little against the scroll
 *   data-parallax="exit"   the hero photograph eases away as the hero scrolls off
 *   data-count             a figure counts up to its value once
 *   data-scroll-progress   a bar that fills with the page's scroll
 *
 * The prerendered HTML is always the finished state. Only elements still below the fold when this
 * runs are hidden, so nothing on screen ever blinks, and without JavaScript or with reduced motion
 * nothing is hidden at all. Every animation is transform, opacity or clip-path.
 */
import type * as Motion from './motion-api'

type MotionApi = typeof Motion
type Cleanup = () => void

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

const RISE = 'translateY(24px)'
const SLIDE = 'translateX(48px)'
const CLOSED = 'inset(0% 0% 100% 0% round var(--radius-photo))'
const OPEN = 'inset(0% 0% 0% 0% round var(--radius-photo))'

let loading: Promise<MotionApi> | undefined

/** Motion is loaded as its own chunk, after the page is interactive. */
export function loadMotion() {
  loading ??= import('./motion-api')
  return loading
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Inline styles set for an animation are removed once it ends, so CSS owns the element again. */
function release(elements: HTMLElement[], properties: string[]) {
  for (const element of elements) for (const property of properties) element.style.removeProperty(property)
}

/** After an animation: Motion writes the final keyframe inline as it ends, so clear it a frame later. */
function releaseAfter(elements: HTMLElement[], properties: string[]) {
  requestAnimationFrame(() => release(elements, properties))
}

function isBelowFold(element: Element) {
  return element.getBoundingClientRect().top > window.innerHeight
}

function setupReveals(m: MotionApi): Cleanup[] {
  const stops: Cleanup[] = []

  for (const trigger of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    if (!isBelowFold(trigger)) continue
    const kind = trigger.dataset.reveal || 'rise'
    const items = kind === 'group' || kind === 'slide' ? ([...trigger.children] as HTMLElement[]) : [trigger]
    if (items.length === 0) continue

    if (kind === 'develop') {
      // A picture that drifts with the scroll already owns its transform; only the frame opens.
      const pictures = [...trigger.querySelectorAll<HTMLElement>(':scope > img.photo')].filter(
        (picture) => !picture.closest('[data-parallax]'),
      )
      trigger.style.clipPath = CLOSED
      for (const picture of pictures) picture.style.transform = 'scale(1.08)'
      stops.push(() => release([trigger, ...pictures], ['clip-path', 'transform']))
      stops.push(
        m.inView(
          trigger,
          () => {
            const opening = m.animate(trigger, { clipPath: [CLOSED, OPEN] }, { duration: 1.1, ease: EASE_OUT })
            opening.then(() => releaseAfter([trigger], ['clip-path']))
            if (pictures.length) {
              const settling = m.animate(pictures, { transform: ['scale(1.08)', 'none'] }, { duration: 1.4, ease: EASE_OUT })
              settling.then(() => releaseAfter(pictures, ['transform']))
            }
          },
          { margin: '0px 0px -12% 0px' },
        ),
      )
      continue
    }

    if (kind === 'rule') {
      trigger.style.transform = 'scaleX(0)'
      stops.push(() => release([trigger], ['transform']))
      stops.push(
        m.inView(
          trigger,
          () => {
            m.animate(trigger, { transform: ['scaleX(0)', 'none'] }, { duration: 0.9, delay: 0.2, ease: EASE_OUT }).then(() =>
              releaseAfter([trigger], ['transform']),
            )
          },
          { margin: '0px 0px -12% 0px' },
        ),
      )
      continue
    }

    const from = kind === 'slide' ? SLIDE : RISE
    for (const item of items) {
      item.style.opacity = '0'
      item.style.transform = from
    }
    stops.push(() => release(items, ['opacity', 'transform']))
    stops.push(
      m.inView(
        trigger,
        () => {
          m.animate(
            items,
            { opacity: [0, 1], transform: [from, 'none'] },
            { duration: kind === 'slide' ? 0.8 : 0.7, ease: EASE_OUT, delay: m.stagger(kind === 'slide' ? 0.09 : 0.07) },
          ).then(() => releaseAfter(items, ['opacity', 'transform']))
        },
        { margin: '0px 0px -10% 0px' },
      ),
    )
  }

  return stops
}

function setupParallax(m: MotionApi): Cleanup[] {
  const stops: Cleanup[] = []
  for (const target of document.querySelectorAll<HTMLElement>('[data-parallax]')) {
    const pictures = [...target.querySelectorAll<HTMLElement>('img.photo')]
    if (pictures.length === 0) continue
    if (target.dataset.parallax === 'exit') {
      // From rest at the top of the page, so the first screen is exactly as composed.
      const drift = m.animate(pictures, { transform: ['none', 'translateY(5%) scale(1.12)'] }, { ease: 'linear' })
      stops.push(m.scroll(drift, { target, offset: ['start start', 'end start'] }))
    } else {
      // The picture is 6% larger than its frame, so the drift never shows an edge.
      const drift = m.animate(
        pictures,
        { transform: ['translateY(-2.5%) scale(1.06)', 'translateY(2.5%) scale(1.06)'] },
        { ease: 'linear' },
      )
      stops.push(m.scroll(drift, { target, offset: ['start end', 'end start'] }))
    }
  }
  return stops
}

function setupCounts(m: MotionApi): Cleanup[] {
  const stops: Cleanup[] = []
  const format = new Intl.NumberFormat('en-IN')
  for (const figure of document.querySelectorAll<HTMLElement>('[data-count]')) {
    const value = Number(figure.dataset.count)
    if (!Number.isFinite(value) || !isBelowFold(figure)) continue
    // Hold the final width, so the figure and the "+" after it never move while it counts.
    figure.style.minWidth = `${figure.getBoundingClientRect().width}px`
    figure.textContent = '0'
    stops.push(() => {
      figure.textContent = format.format(value)
      release([figure], ['min-width'])
    })
    stops.push(
      m.inView(
        figure,
        () => {
          m.animate(0, value, {
            duration: 1.6,
            ease: EASE_OUT,
            onUpdate: (latest) => {
              figure.textContent = format.format(Math.round(latest))
            },
          }).then(() => {
            figure.textContent = format.format(value)
            releaseAfter([figure], ['min-width'])
          })
        },
        { margin: '0px 0px -10% 0px' },
      ),
    )
  }
  return stops
}

function setupProgress(m: MotionApi): Cleanup[] {
  return [...document.querySelectorAll<HTMLElement>('[data-scroll-progress]')].map((bar) =>
    m.scroll(m.animate(bar, { transform: ['scaleX(0)', 'scaleX(1)'] }, { ease: 'linear' })),
  )
}

/** Wires every effect on the page and returns one function that removes them all. */
export function setupPageMotion(m: MotionApi): Cleanup {
  if (prefersReducedMotion()) return () => {}
  const stops = [...setupReveals(m), ...setupParallax(m), ...setupCounts(m), ...setupProgress(m)]
  return () => stops.forEach((stop) => stop())
}
