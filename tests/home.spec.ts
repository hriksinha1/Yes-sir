import { expect, test, type Page } from '@playwright/test'

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) <= 820

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 40))
    }
  })
}

test.describe('homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('has one h1, a heading per section and no console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
    page.on('pageerror', (error) => errors.push(error.message))
    await page.reload()
    await expect(page.locator('h1')).toHaveCount(1)
    for (const section of await page.locator('main > section').all()) {
      const labelledBy = await section.getAttribute('aria-labelledby')
      expect(labelledBy, 'every section is labelled by its heading').toBeTruthy()
      await expect(page.locator(`#${labelledBy}`)).toHaveCount(1)
    }
    expect(errors).toEqual([])
  })

  test('the server-rendered HTML already contains the content', async ({ request }) => {
    const html = await (await request.get('/')).text()
    expect(html).toContain('id="hero-title"')
    expect(html).toContain('Frequently asked')
    expect(html).toContain('"@type":"FAQPage"')
    expect(html).not.toContain('aggregateRating')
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
  })

  test('new-tab links are safe and contact links match the published details', async ({ page }) => {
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

  test('the primary booking action is visible on the first screen', async ({ page }) => {
    const cta = page.locator('.hero__cta')
    await expect(cta).toBeInViewport()
    await expect(cta).toHaveAttribute('href', 'https://yes-sir.in/home')
  })

  test('the skip link is the first tab stop and moves focus to main', async ({ page }) => {
    await page.keyboard.press('Tab')
    const skip = page.locator('.skip-link')
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#main$/)
  })

  test('services: tabs switch on click and with arrow keys', async ({ page }) => {
    const tabs = page.getByRole('tab')
    await expect(tabs).toHaveCount(6)
    await tabs.nth(1).click()
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
    await expect(page.locator('#service-panel h3')).toHaveText('YesRoom')
    await page.keyboard.press(isMobile(page) ? 'ArrowRight' : 'ArrowDown')
    await expect(tabs.nth(2)).toBeFocused()
    await expect(page.locator('#service-panel h3')).toHaveText('Looks Makeover')
    await page.keyboard.press('End')
    await expect(page.locator('#service-panel h3')).toHaveText('Body Hair Removal')
    await page.keyboard.press('ArrowDown')
    await expect(page.locator('#service-panel h3')).toHaveText('Massage Therapy')
  })

  test('reviews: the pager steps forward and back with wrap-around', async ({ page }) => {
    const first = page.locator('.review').first()
    const start = (await first.textContent()) ?? ""
    await page.getByRole('button', { name: 'Next reviews' }).click()
    await expect(first).not.toHaveText(start)
    await page.getByRole('button', { name: 'Previous reviews' }).click()
    await expect(first).toHaveText(start)
    await page.getByRole('button', { name: 'Previous reviews' }).click()
    await expect(first).not.toHaveText(start)
  })

  test('FAQ: one answer open at a time, state exposed to assistive tech', async ({ page }) => {
    const questions = page.locator('.faq-item button')
    await expect(questions.first()).toHaveAttribute('aria-expanded', 'true')
    await questions.nth(2).click()
    await expect(questions.nth(2)).toHaveAttribute('aria-expanded', 'true')
    await expect(questions.first()).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('#faq-answer-2')).toBeVisible()
    await expect(page.locator('#faq-answer-0')).toBeHidden()
    await questions.nth(2).press('Enter')
    await expect(questions.nth(2)).toHaveAttribute('aria-expanded', 'false')
  })

  test('pricing: choosing a city announces its rate and highlights it', async ({ page }) => {
    const select = page.getByLabel('Check your city')
    await select.selectOption('kolkata')
    await expect(page.locator('#city-price-status')).toHaveText('Kolkata: from ₹999 + GST per hour.')
    await expect(page.locator('.price-tier').first()).toHaveClass(/price-tier--selected/)
    await select.selectOption('pune')
    await expect(page.locator('#city-price-status')).toHaveText('Pune: from ₹1,599 + GST per hour.')
    await expect(page.locator('.city-link--selected')).toHaveAttribute('href', 'https://yes-sir.in/male-to-male-massage-pune')
  })
})

test.describe('mobile navigation', () => {
  test('the menu opens, traps nothing, closes with Escape and on link tap', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Open navigation menu' })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await toggle.click()
    const closeToggle = page.getByRole('button', { name: 'Close navigation menu' })
    await expect(closeToggle).toHaveAttribute('aria-expanded', 'true')
    await expect(page.locator('#mobile-navigation')).toBeVisible()
    await expect(page.locator('#mobile-navigation a').first()).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(page.locator('#mobile-navigation')).toBeHidden()
    await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused()

    await page.getByRole('button', { name: 'Open navigation menu' }).click()
    await page.locator('#mobile-navigation').getByRole('link', { name: 'Pricing' }).click()
    await expect(page.locator('#mobile-navigation')).toBeHidden()
    await expect(page).toHaveURL(/#pricing$/)
  })

  test('the sticky booking bar appears after the hero and hides at the closing CTA', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const bar = page.locator('.sticky-booking-bar')
    await expect(bar).not.toHaveClass(/--visible/)
    await page.evaluate(() => window.scrollTo({ top: document.getElementById('problem')?.offsetTop ?? 0, behavior: 'instant' }))
    await expect(bar).toHaveClass(/--visible/)
    await page.evaluate(() => document.getElementById('book')?.scrollIntoView({ behavior: 'instant', block: 'center' }))
    await expect(bar).not.toHaveClass(/--visible/)
  })
})

test.describe('accessibility', () => {
  for (const width of [1440, 390]) {
    test(`axe finds no WCAG 2.2 A/AA violations at ${width}px`, async ({ page }) => {
      const { default: AxeBuilder } = await import('@axe-core/playwright')
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      await scrollThrough(page)
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      const summary = results.violations.map((violation) => ({
        id: violation.id,
        nodes: violation.nodes.map((node) => node.target.join(' ')).slice(0, 5),
      }))
      expect(summary).toEqual([])
    })
  }
})
