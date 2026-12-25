import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const scrollTop = (page: Page) => page.evaluate(() => Math.round(window.scrollY))
const pageWidth = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth)

test('fits every screen in both languages', async ({ page }) => {
  await page.goto('./')
  for (const language of ['es', 'en']) {
    await expect(page.locator('html')).toHaveAttribute('lang', language)
    for (const width of [320, 390, 820, 1280, 1920]) {
      await page.setViewportSize({ width, height: 844 })
      expect(await pageWidth(page), `${language} at ${width}px`).toBe(width)
    }
    await page.getByRole('button', { name: /Switch to English|Cambiar a español/ }).click()
  }
})

test('takes the language and the theme from the system', async ({ browser }) => {
  const page = await browser.newPage({ locale: 'fr-FR', colorScheme: 'dark' })
  await page.goto('http://127.0.0.1:4174/Portfolio/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.close()
})

test('remembers the language and the theme', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await page.getByRole('button', { name: 'Change theme: System' }).click()
  await expect(page.locator('html')).not.toHaveClass(/is-revealing/)
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.getByRole('button', { name: 'Change theme: Dark' })).toBeVisible()
})

test('survives quick theme changes', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('./')
  await page.getByRole('button', { name: /Cambiar tema/ }).evaluate((button: HTMLButtonElement) => {
    for (let click = 0; click < 4; click++) setTimeout(() => button.click(), click * 60)
  })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('html')).not.toHaveClass(/is-revealing/)
  expect(errors).toEqual([])
})

test('smooths the wheel and stays still on a click', async ({ page }) => {
  await page.goto('./')
  await page.mouse.click(720, 90)
  await page.waitForTimeout(400)
  expect(await scrollTop(page)).toBe(0)

  await page.mouse.wheel(0, 600)
  const steps = new Set<number>()
  await expect
    .poll(async () => steps.add(await scrollTop(page)) && Math.max(...steps), { intervals: [30] })
    .toBeGreaterThan(590)
  expect(steps.size).toBeGreaterThan(5)
})

test('suggests where to go when nobody moves', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Sigue bajando' }).click()
  await expect.poll(() => scrollTop(page)).toBeGreaterThan(600)
  await page.keyboard.press('End')
  await page.getByRole('button', { name: 'Volver arriba' }).click()
  await expect.poll(() => scrollTop(page)).toBe(0)
})

test('finds a map and applies its preset', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: /O con un atajo/ }).click()
  const demo = page.getByRole('group', { name: /ReshadeDBD/ })
  const search = demo.getByRole('textbox')
  await search.fill('co')
  await expect(demo.getByRole('button')).toHaveText([/Coldwind Farm/, /Raccoon City/])
  await search.fill('lerys')
  await search.press('Enter')
  await expect(demo.getByText("Léry's Memorial Institute → Lerys_v2")).toBeVisible()
})

test('shows every project without opening anything', async ({ page }) => {
  await page.goto('./')
  for (const name of ['THELABARBER', 'EclipseOptimizer', 'EclipseBackup', 'EclipseCord', 'bus-tool']) {
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }
})

test('moves the titles and the text as one', async ({ page }) => {
  await page.goto('./')
  await page.waitForTimeout(2500)
  const title = (await page.getByRole('heading', { level: 1 }).boundingBox())!
  const photograph = (scrolled: number) => page.screenshot({ clip: { ...title, y: title.y - scrolled } })

  // With the animation stopped, only the browser can move what is painted.
  await page.evaluate(() => {
    window.requestAnimationFrame = () => 0
  })
  const before = await photograph(0)
  await page.evaluate(() => window.scrollTo(0, 90))
  expect(await scrollTop(page)).toBe(90)
  expect((await photograph(90)).equals(before)).toBe(true)
})

test('shares a link preview with its own address and size', async ({ page, request }) => {
  await page.goto('./')
  const meta = (name: string) => page.locator(`meta[property="og:image${name}"]`).getAttribute('content')
  const address = await meta('')
  expect(address).toMatch(/^https:\/\/jaimegpm\.github\.io\/Portfolio\/assets\/og-[\w-]+\.png$/)
  const image = await request.get(new URL(address!).pathname)
  expect(image.headers()['content-type']).toBe('image/png')
  const bytes = await image.body()
  expect(String(bytes.readUInt32BE(16))).toBe(await meta(':width'))
  expect(String(bytes.readUInt32BE(20))).toBe(await meta(':height'))
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`has no accessibility problems in ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('./')
    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([])
  })
}
