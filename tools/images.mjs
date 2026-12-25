import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import { chromium } from '@playwright/test'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const PAPER = '#f6f4ef'
const SETTLE_MS = 5200

const ICONS = [
  { file: 'public/apple-touch-icon.png', size: 180, zoom: 1 },
  { file: 'public/icon-192.png', size: 192, zoom: 1 },
  { file: 'public/icon-512.png', size: 512, zoom: 1 },
  { file: 'public/icon-maskable-512.png', size: 512, zoom: 0.76 },
]

// An .ico file is a short header followed by a normal PNG.
function toIco(png, size) {
  const header = Buffer.alloc(22)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(1, 4)
  header.writeUInt8(size, 6)
  header.writeUInt8(size, 7)
  header.writeUInt16LE(1, 10)
  header.writeUInt16LE(32, 12)
  header.writeUInt32LE(png.length, 14)
  header.writeUInt32LE(header.length, 18)
  return Buffer.concat([header, png])
}

async function renderIcon(browser, svg, { size, zoom, background }) {
  const page = await browser.newPage({ viewport: { width: size, height: size } })
  const source = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
  await page.setContent(
    `<body style="margin:0;background:${background}"><img src="${source}" style="display:block;width:100vw;scale:${zoom}">`,
  )
  const png = await page.screenshot({ omitBackground: true })
  await page.close()
  return png
}

async function renderSocialImage(browser) {
  const server = await createServer({ root, base: '/', server: { port: 0 }, logLevel: 'error' })
  await server.listen()
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.goto(new URL('/tools/social/index.html', server.resolvedUrls.local[0]).href)
  await page.waitForTimeout(SETTLE_MS)
  const png = await page.screenshot()
  await server.close()
  return png
}

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? 'msedge' })
const svg = await readFile(`${root}/public/favicon.svg`, 'utf8')

for (const { file, size, zoom } of ICONS) {
  await writeFile(`${root}/${file}`, await renderIcon(browser, svg, { size, zoom, background: PAPER }))
}
const favicon = await renderIcon(browser, svg, { size: 32, zoom: 1, background: 'transparent' })
await writeFile(`${root}/public/favicon.ico`, toIco(favicon, 32))
await writeFile(`${root}/src/assets/og.png`, await renderSocialImage(browser))
await browser.close()
