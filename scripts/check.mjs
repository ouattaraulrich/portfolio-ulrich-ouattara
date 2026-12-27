// Browser check: screenshots at several widths, console errors, anchors, filters, contact form.
// Usage: node scripts/check.mjs <base-url> <out-dir>
import { chromium } from 'playwright-core'
const [base, out] = process.argv.slice(2)
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const errors = []

async function scrollThrough(p) {
  const h = await p.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < h; y += 500) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(90) }
  await p.waitForTimeout(800)
}

for (const [name, w, hgt] of [['desktop', 1440, 900], ['tablet', 834, 1112], ['mobile', 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: hgt } })
  p.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`))
  p.on('pageerror', (e) => errors.push(`${name}: ${e.message}`))
  await p.goto(base, { waitUntil: 'networkidle' })
  await p.waitForTimeout(1800)
  await p.screenshot({ path: `${out}/${name}-hero.png` })
  await scrollThrough(p)
  // Viewport shots per section: full-page captures mis-stitch scroll-linked layouts.
  for (const id of ['a-propos', 'quiz-arena', 'nexora', 'unibus', 'mes-depenses', 'meteo', 'halo', 'jarvis', 'djassa', 'memo', 'index-projets', 'competences', 'parcours', 'contact']) {
    await p.evaluate((id) => document.getElementById(id).scrollIntoView({ behavior: 'instant' }), id)
    await p.waitForTimeout(700)
    await p.screenshot({ path: `${out}/${name}-${id}.png` })
  }
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  console.log(name, 'horizontal overflow px:', overflow)
  await p.close()
}

const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.route('https://formspree.test/**', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }))
await p.goto(base, { waitUntil: 'networkidle' })
const missing = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h !== '#' && !document.querySelector(h)))
console.log('broken anchors:', missing)
const ext = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="http"]')].map((a) => a.href))])
for (const u of ext) { const r = await fetch(u, { method: 'GET', redirect: 'follow' }).catch(() => null); console.log('link', r?.status, u) }

await p.locator('#index-projets').scrollIntoViewIfNeeded()
await p.getByRole('button', { name: /^Mobile/ }).click(); await p.waitForTimeout(500)
console.log('filter Mobile ->', await p.locator('#index-projets ul > li').count())
await p.getByRole('button', { name: /^Tous/ }).click()
await p.getByPlaceholder('Flutter, PostgreSQL').fill('postgres'); await p.waitForTimeout(600)
console.log('search postgres ->', await p.locator('#index-projets ul > li').count())
await p.getByPlaceholder('Flutter, PostgreSQL').fill('zzz'); await p.waitForTimeout(600)
console.log('search zzz empty state:', await p.getByText('Aucun projet ne correspond').isVisible())
await p.locator('#index-projets').screenshot({ path: `${out}/index-empty.png` })

if (await p.locator('form').count()) {
  await p.locator('#contact').scrollIntoViewIfNeeded()
  await p.getByRole('button', { name: 'Envoyer le message' }).click()
  console.log('validation errors:', await p.locator('[id$="-error"]').count(), 'focused:', await p.evaluate(() => document.activeElement?.id))
  await p.fill('#name', 'Awa Koné'); await p.fill('#email', 'awa@exemple.ci'); await p.fill('#message', 'Bonjour, je souhaite échanger sur un stage.')
  await p.getByRole('button', { name: 'Envoyer le message' }).click(); await p.waitForTimeout(800)
  console.log('sent state:', await p.getByText('Message envoyé.').isVisible())
  await p.locator('#contact').screenshot({ path: `${out}/contact-sent.png` })
} else console.log('contact: no form (not configured)')

const cv = await b.newPage({ viewport: { width: 1000, height: 1200 } })
cv.on('pageerror', (e) => errors.push(`cv: ${e.message}`))
await cv.goto(base.replace(/\/$/, '') + '/cv.html', { waitUntil: 'networkidle' })
await cv.screenshot({ path: `${out}/cv.png`, fullPage: true })
await cv.pdf?.({ path: `${out}/cv.pdf`, format: 'A4' }).catch(() => {})

console.log('errors:', errors)
await b.close()
