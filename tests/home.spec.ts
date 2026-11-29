import { expect, test, type Page } from '@playwright/test'
import { photos } from '../src/data/images'

const isCompact = (page: Page) => (page.viewportSize()?.width ?? 1440) <= 820

/**
 * Waits until no time-based animation is running (scroll reveals, the hero entrance). Animations
 * driven by the scroll position itself (Motion's scroll(), on a ScrollTimeline) never finish, so
 * they are left out: they rest wherever the page is scrolled to.
 */
async function settle(page: Page) {
  await page.waitForTimeout(120) // lets IntersectionObserver report what just scrolled in
  await page.waitForFunction(() =>
    document.getAnimations().every((animation) => animation.timeline !== document.timeline || animation.playState !== 'running'),
  )
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 40))
    }
  })
  await settle(page)
}

/** Waits for hydration: until React attaches, the prerendered controls look ready but do nothing. */
async function open(page: Page) {
  await page.goto('/')
  await page.waitForFunction(() => {
    const control = document.querySelector('.faq-item__trigger')
    return control !== null && Object.keys(control).some((key) => key.startsWith('__reactProps'))
  })
}

test.describe('homepage', () => {
  test.beforeEach(async ({ page }) => {
    await open(page)
  })

  test('has one h1, a heading per section and no console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
    page.on('pageerror', (error) => errors.push(error.message))
    await open(page)
    await expect(page.locator('h1')).toHaveCount(1)
    for (const section of await page.locator('main > section').all()) {
      const labelledBy = await section.getAttribute('aria-labelledby')
      expect(labelledBy, 'every section is labelled by its heading').toBeTruthy()
      await expect(page.locator(`#${labelledBy}`)).toHaveCount(1)
    }
    expect(errors).toEqual([])
  })

  test('the server-rendered HTML already contains all the content', async ({ request }) => {
    const html = await (await request.get('/')).text()
    expect(html).toContain('id="hero-title"')
    // Closed FAQ answers, unselected services and off-screen reviews must be crawlable too.
    expect(html).toContain('private-suite option in select cities. You book a hygienic room')
    expect(html).toContain('Full body coverage')
    expect(html.match(/<blockquote/g)).toHaveLength(6)
    expect(html).toContain('"@type":"FAQPage"')
    expect(html).not.toContain('aggregateRating')
    expect(html).not.toContain('availableLanguage')
  })

  test('has no horizontal overflow and every image loads', async ({ page }) => {
    await scrollThrough(page)
    await page.waitForLoadState('networkidle')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBe(0)
    const broken = await page.evaluate(() =>
      [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src),
    )
    expect(broken).toEqual([])
  })

  test('every in-page link points at an element that exists', async ({ page }) => {
    const hashes = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].map((link) => link.getAttribute('href')),
    )
    expect(hashes.length).toBeGreaterThan(0)
    for (const hash of new Set(hashes)) {
      await expect(page.locator(hash ?? '#missing'), `${hash} exists`).toHaveCount(1)
    }
    await expect(page.locator('a[href="#"]')).toHaveCount(0)
  })

  test('new-tab links are safe and contact links match the live support record', async ({ page }) => {
    const unsafe = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')]
        .filter((link) => !(link.rel.includes('noopener') && link.rel.includes('noreferrer')))
        .map((link) => link.href),
    )
    expect(unsafe).toEqual([])
    await expect(page.locator('a[href="tel:+919240241690"]').first()).toBeAttached()
    await expect(page.locator('a[href="https://wa.me/919147212865?text=Hi"]').first()).toBeAttached()
    await expect(page.locator('a[href="mailto:accounts@yes-sir.in"]').first()).toBeAttached()
    // 760 307 0744 is only the live site's pre-load fallback and must never ship.
    await expect(page.locator('a[href*="7603070744"]')).toHaveCount(0)
    expect(await page.content()).not.toMatch(/760[\s-]?307[\s-]?0744/)
  })

  test('uses the live addresses for the pages whose old links returned 404', async ({ page }) => {
    for (const path of ['/male-to-male-massage-bangalore', '/privacy', '/cancellation-policy?section=7']) {
      await expect(page.locator(`a[href="https://yes-sir.in${path}"]`).first(), path).toBeAttached()
    }
    await expect(page.locator('a[href$="-bengaluru"], a[href$="/privacy-policy"], a[href$="cancellation-refund-policy"]')).toHaveCount(0)
  })

  test('the primary booking action is visible on the first screen', async ({ page }) => {
    const cta = page.locator('.hero__cta')
    await expect(cta).toBeInViewport()
    await expect(cta).toHaveAttribute('href', 'https://yes-sir.in/home')
  })

  test('no more than one gold button is on screen at any scroll position', async ({ page }) => {
    test.setTimeout(90_000)
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    const offenders: string[] = []
    for (let y = 0; y < height; y += 260) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
      await page.waitForTimeout(430) // observers, then the sticky bar's slide
      const gold = await page.evaluate(() => {
        const header = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
        return [...document.querySelectorAll<HTMLElement>('.button--gold')]
          .filter((button) => {
            const rect = button.getBoundingClientRect()
            const top = button.closest('.site-header') ? 0 : header
            return rect.width > 0 && rect.bottom > top + 8 && rect.top < window.innerHeight - 8 &&
              getComputedStyle(button).visibility === 'visible'
          })
          .map((button) => button.parentElement?.className || button.className)
      })
      if (gold.length > 1) offenders.push(`scroll ${y}: ${gold.join(' + ')}`)
    }
    expect(offenders).toEqual([])
  })

  test('the skip link is the first tab stop and moves focus to main', async ({ page }) => {
    await page.keyboard.press('Tab')
    const skip = page.locator('.skip-link')
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#main$/)
  })

  test('services: tabs switch panel and photograph, by click and by arrow keys', async ({ page }) => {
    const tabs = page.getByRole('tab')
    await expect(tabs).toHaveCount(6)
    const panel = page.locator('[role="tabpanel"][data-state="active"]')
    await tabs.nth(1).click()
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
    await expect(panel.locator('h3')).toHaveText('YesRoom')
    await expect(panel.locator('img')).toHaveAttribute('src', /yesroom/)
    // Each tab controls its own labelled panel.
    const controls = await tabs.nth(1).getAttribute('aria-controls')
    await expect(panel).toHaveAttribute('id', controls ?? '')
    const forward = isCompact(page) ? 'ArrowRight' : 'ArrowDown'
    await page.keyboard.press(forward)
    await expect(tabs.nth(2)).toBeFocused()
    await expect(panel.locator('h3')).toHaveText('Looks Makeover')
    await expect(panel.getByRole('link', { name: 'Request a callback' })).toHaveAttribute('href', 'https://yes-sir.in/login')
    await page.keyboard.press('End')
    await expect(panel.locator('h3')).toHaveText('Body Hair Removal')
    await page.keyboard.press(forward)
    await expect(panel.locator('h3')).toHaveText('Massage Therapy')
    await expect(page.locator('[role="tabpanel"]:visible')).toHaveCount(1)
  })

  test('reviews: the rail steps, wraps at both ends and links each review to its source', async ({ page }) => {
    const rail = page.locator('.review-rail')
    await rail.scrollIntoViewIfNeeded()
    const status = page.locator('.pager__count .sr-only')
    await expect(status).toHaveText(/^Reviews? 1\b/)
    const next = page.getByRole('button', { name: 'Next review' })
    const previous = page.getByRole('button', { name: 'Previous review' })
    await next.click()
    await expect(status).toHaveText(/^Reviews? 2\b/)
    await previous.click()
    await expect(status).toHaveText(/^Reviews? 1\b/)
    await previous.click()
    await expect(status).toHaveText(/6 of 6$/)
    await next.click()
    await expect(status).toHaveText(/^Reviews? 1\b/)
    await expect(rail.locator('.review__source')).toHaveCount(6)
    await expect(rail.locator('.review__source').first()).toHaveAttribute('href', 'https://share.google/zad2cIyarTs8jxkCT')
  })

  test('FAQ: one answer at a time, arrow keys, state exposed to assistive tech', async ({ page }) => {
    const questions = page.locator('.faq-item__trigger')
    const answers = page.locator('.faq-answer')
    await expect(questions.first()).toHaveAttribute('aria-expanded', 'true')
    await expect(answers.first()).toBeVisible()
    await expect(answers.nth(2)).toBeHidden()
    await questions.nth(2).click()
    await expect(questions.nth(2)).toHaveAttribute('aria-expanded', 'true')
    await expect(questions.first()).toHaveAttribute('aria-expanded', 'false')
    await expect(answers.nth(2)).toBeVisible()
    await expect(answers.first()).toBeHidden()
    const controls = await questions.nth(2).getAttribute('aria-controls')
    await expect(answers.nth(2)).toHaveAttribute('id', controls ?? '')
    await page.keyboard.press('ArrowDown')
    await expect(questions.nth(3)).toBeFocused()
    await page.keyboard.press('Home')
    await expect(questions.first()).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(questions.first()).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Space')
    await expect(questions.first()).toHaveAttribute('aria-expanded', 'false')
    await expect(answers.first()).toBeHidden()
  })

  test('pricing: choosing a city announces its rate, highlights it and links its page', async ({ page }) => {
    const select = page.getByLabel('Check your city')
    await select.selectOption('kolkata')
    await expect(page.locator('#city-price-status')).toHaveText('Kolkata: from ₹999 + GST per hour.')
    await expect(page.locator('.rate-card:not(.rate-card--check)').first()).toHaveClass(/rate-card--selected/)
    await select.selectOption('bangalore')
    await expect(page.locator('#city-price-status')).toHaveText('Bengaluru: from ₹1,599 + GST per hour.')
    await expect(page.locator('.rate-card:not(.rate-card--check)').nth(1)).toHaveClass(/rate-card--selected/)
    await expect(page.locator('.rate-card:not(.rate-card--check)').first()).not.toHaveClass(/rate-card--selected/)
    await expect(page.locator('.city-link--selected')).toHaveAttribute('href', 'https://yes-sir.in/male-to-male-massage-bangalore')
    await expect(page.getByRole('link', { name: 'See the Bengaluru page' })).toHaveAttribute('href', 'https://yes-sir.in/male-to-male-massage-bangalore')
  })
})

/*
 * Art direction, measured: both people stay in frame, and no word or button sits on a face or on
 * working hands. Subject boxes live with each photograph in src/data/images.ts.
 */
test.describe('photography', () => {
  const sizes = [
    [1920, 1080], [1440, 900], [1280, 800], [1024, 768], [981, 720], [900, 700], [821, 900],
    [768, 1024], [640, 900], [430, 932], [390, 844], [375, 812], [360, 740], [320, 640],
  ] as const
  const spreads = [
    { name: 'hero', section: '#top', subjects: photos.hero.subjects },
    { name: 'closing', section: '#book', subjects: photos.closing.subjects },
  ]

  for (const [width, height] of sizes) {
    test(`no text covers a face or hands at ${width}x${height}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'chromium', 'sets its own viewport; one engine is enough')
      await page.setViewportSize({ width, height })
      await open(page)
      for (const spread of spreads) {
        await page.locator(spread.section).evaluate((element) => element.scrollIntoView({ behavior: 'instant' }))
        await settle(page)
        const result = await page.locator(spread.section).evaluate((section, subjects) => {
          const image = section.querySelector('img.photo') as HTMLImageElement
          const frame = image.getBoundingClientRect()
          const [px, py] = getComputedStyle(image).objectPosition.split(' ').map((value) => parseFloat(value) / 100)
          const naturalW = Number(image.getAttribute('width'))
          const naturalH = Number(image.getAttribute('height'))
          const scale = Math.max(frame.width / naturalW, frame.height / naturalH)
          const drawnW = naturalW * scale
          const drawnH = naturalH * scale
          const left = frame.left + (frame.width - drawnW) * (px ?? 0.5)
          const top = frame.top + (frame.height - drawnH) * (py ?? 0.5)

          const textRects: { text: string; rect: DOMRect }[] = []
          const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (!node.textContent?.trim() || node.parentElement?.closest('.sr-only')) continue
            const range = document.createRange()
            range.selectNodeContents(node)
            for (const rect of range.getClientRects()) textRects.push({ text: node.textContent.trim(), rect })
          }
          section.querySelectorAll('.button, .store-link').forEach((button) =>
            textRects.push({ text: `button ${button.textContent?.trim()}`, rect: button.getBoundingClientRect() }),
          )

          const hidden: string[] = []
          const covered: string[] = []
          subjects.forEach(([x0, y0, x1, y1], index) => {
            const box = { l: left + x0 * drawnW, t: top + y0 * drawnH, r: left + x1 * drawnW, b: top + y1 * drawnH }
            const seen = {
              l: Math.max(box.l, frame.left), t: Math.max(box.t, frame.top),
              r: Math.min(box.r, frame.right), b: Math.min(box.b, frame.bottom),
            }
            const share = (Math.max(0, seen.r - seen.l) * Math.max(0, seen.b - seen.t)) / ((box.r - box.l) * (box.b - box.t))
            if (share < 0.9) hidden.push(`subject ${index}: ${Math.round(share * 100)}% in frame`)
            for (const { text, rect } of textRects) {
              const w = Math.min(rect.right, seen.r) - Math.max(rect.left, seen.l)
              const h = Math.min(rect.bottom, seen.b) - Math.max(rect.top, seen.t)
              if (w > 2 && h > 2) covered.push(`subject ${index} under "${text.slice(0, 30)}" (${Math.round(w)}x${Math.round(h)}px)`)
            }
          })
          return { hidden, covered }
        }, spread.subjects ?? [])
        expect.soft(result.hidden, `${spread.name}: people in frame`).toEqual([])
        expect.soft(result.covered, `${spread.name}: text over people`).toEqual([])
      }
    })
  }
})

test.describe('mobile navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await open(page)
  })

  test('the menu is a modal dialog that traps focus and returns it on Escape', async ({ page }) => {
    const toggle = page.locator('.menu-toggle')
    await expect(toggle).toHaveAccessibleName('Open navigation menu')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await toggle.click()
    const menu = page.getByRole('dialog', { name: 'Menu' })
    await expect(menu).toBeVisible()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    for (let i = 0; i < 16; i += 1) {
      await page.keyboard.press('Tab')
      expect(await page.evaluate(() => document.activeElement?.closest('[role="dialog"]') !== null), `tab ${i + 1} stays inside`).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(toggle).toBeFocused()
  })

  test('the close button and in-page links dismiss the menu', async ({ page }) => {
    const toggle = page.locator('.menu-toggle')
    await toggle.click()
    await page.getByRole('button', { name: 'Close navigation menu' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()

    await toggle.click()
    await page.getByRole('dialog').getByRole('link', { name: 'Pricing' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(page).toHaveURL(/#pricing$/)
    await expect(page.locator('#pricing-title')).toBeInViewport()
    // The scroll lock is released.
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
  })

  test('a menu left open closes when the window grows to desktop width', async ({ page }) => {
    await page.locator('.menu-toggle').click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.setViewportSize({ width: 1280, height: 800 })
    await expect(page.getByRole('dialog')).toBeHidden()
  })

  test('the sticky booking bar appears between booking buttons and hides at the closing one', async ({ page }) => {
    const bar = page.locator('.sticky-booking-bar')
    await expect(bar).toBeHidden()
    await page.evaluate(() => window.scrollTo({ top: document.getElementById('problem')?.offsetTop ?? 0, behavior: 'instant' }))
    await expect(bar).toBeVisible()
    await page.evaluate(() => document.querySelector('#book [data-primary-cta]')?.scrollIntoView({ behavior: 'instant', block: 'center' }))
    await expect(bar).toBeHidden()
  })
})

test.describe('accessibility', () => {
  for (const width of [1440, 390]) {
    test(`axe finds no WCAG 2.2 A/AA violations at ${width}px`, async ({ page }) => {
      const { default: AxeBuilder } = await import('@axe-core/playwright')
      await page.setViewportSize({ width, height: 900 })
      await open(page)
      await scrollThrough(page)
      const scan = async () => {
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze()
        return results.violations.map((violation) => ({
          id: violation.id,
          nodes: violation.nodes.map((node) => node.target.join(' ')).slice(0, 5),
        }))
      }
      expect(await scan(), 'page at rest').toEqual([])
      if (width === 390) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
        await page.locator('.menu-toggle').click()
        await expect(page.getByRole('dialog')).toBeVisible()
        expect(await scan(), 'menu open').toEqual([])
      }
    })
  }
})
