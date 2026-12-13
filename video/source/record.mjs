// Drives the real Tsunagu site inside a phone frame and records frames via CDP screencast.
import puppeteer from 'puppeteer-core'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const OUT = resolve(process.argv[2] ?? './frames')
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-first-run', '--window-size=1920,1080', '--hide-scrollbars', '--force-device-scale-factor=1'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 })
await page.goto('file://' + resolve('stage.html'), { waitUntil: 'networkidle0' })
await wait(800)
const frame = page.frames().find((f) => f.url().includes('localhost:4173'))
if (!frame) throw new Error('site frame not found')
const R = { x: 1306, y: 56, s: 1.2 } // phone screen position once it has slid in
const VH = 968 / R.s // visible iframe height in site px

// ---- helpers working inside the site frame ----
const rectOf = (text, sel, exact) => frame.evaluate((text, sel, exact) => {
  const e = [...document.querySelectorAll(sel)].find((e) => {
    const t = e.textContent.trim()
    return (exact ? t === text : t.startsWith(text)) && e.offsetParent !== null
  })
  if (!e) return null
  const r = e.getBoundingClientRect()
  return { x: r.left, y: r.top, w: r.width, h: r.height }
}, text, sel, exact)

const scrollBy = (dy, ms = 700) => frame.evaluate((dy, ms) => new Promise((done) => {
  const y0 = scrollY, t0 = performance.now()
  const step = (t) => {
    const p = Math.min(1, (t - t0) / ms), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
    scrollTo(0, y0 + dy * e)
    p < 1 ? requestAnimationFrame(step) : done()
  }
  requestAnimationFrame(step)
}), dy, ms)

/** Scroll so the element's top sits `top` px below the top of the phone screen. */
async function scrollToEl(text, sel = '*', { top = 84, ms = 800, exact = false } = {}) {
  const r = await rectOf(text, sel, exact)
  if (!r) throw new Error('scroll target not found: ' + text)
  await scrollBy(r.y - top, ms)
}

async function tap(text, sel = 'button', { exact = false, hold = 250 } = {}) {
  let r = await rectOf(text, sel, exact)
  if (!r) throw new Error('tap target not found: ' + text)
  const mid = r.y + r.h / 2
  if (mid > VH - 110 || mid < 90) { await scrollBy(mid - VH * 0.55, 550); r = await rectOf(text, sel, exact) }
  const x = R.x + (r.x + r.w / 2) * R.s, y = R.y + (r.y + r.h / 2) * R.s
  await page.evaluate((x, y) => window.stage.finger(x, y), x, y)
  await wait(520)
  await page.evaluate((x, y) => window.stage.press(x, y), x, y)
  await wait(120)
  await page.mouse.click(x, y)
  await wait(hold)
}
async function tapSel(sel, hold = 250) {
  const r = await frame.evaluate((sel) => { const b = document.querySelector(sel).getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height } }, sel)
  const x = R.x + (r.x + r.w / 2) * R.s, y = R.y + (r.y + r.h / 2) * R.s
  await page.evaluate((x, y) => window.stage.finger(x, y), x, y)
  await wait(480)
  await page.evaluate((x, y) => window.stage.press(x, y), x, y)
  await wait(110)
  await page.mouse.click(x, y)
  await wait(hold)
}
async function menuTo(label) {
  await tapSel('button[aria-label="Menu"]', 330)
  await tap(label, 'header nav a', { exact: true, hold: 350 })
}
const caption = (c) => page.evaluate((c) => window.stage.caption(c), c)

// ---- recording ----
const cdp = await page.createCDPSession()
const stamps = []
let n = 0
const pending = []
cdp.on('Page.screencastFrame', (f) => {
  cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {})
  const name = `f${String(n++).padStart(5, '0')}.jpg`
  stamps.push([name, f.metadata.timestamp])
  pending.push(writeFile(`${OUT}/${name}`, Buffer.from(f.data, 'base64')))
})

// restart intro animation, then start capture
await page.evaluate(() => { const i = document.getElementById('intro'); i.replaceWith(i.cloneNode(true)) })
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 93, everyNthFrame: 1 })
await wait(250)
const T0 = Date.now()
const log = []
const until = async (s, label) => { const d = T0 + s * 1000 - Date.now(); log.push(`${label ?? ''} @${s}s slack ${Math.round(d)}ms`); if (d > 0) await wait(d) }

// 0.0 Intro card
await until(3.0, 'intro')
await page.evaluate(() => window.stage.start())
caption({ n: 1, chapter: 'The problem', title: 'Donations arrive <em>slowly</em>', text: 'After the 2011 Tohoku earthquake, public donations took months to reach the people who needed them.', stat: ['about 15%', 'had reached victims about three months later'] })
await until(4.7)
await scrollToEl('Key facts', 'h2, p, span', { top: 150, ms: 1400 }).catch(() => scrollBy(520, 1400))
await until(7.3)
await scrollBy(240, 1000)

// 8.8 Trust game
await until(8.8, 'problem nav')
await menuTo('Problem')
caption({ n: 2, chapter: 'The trust game', title: 'With no checks, <em>cheating pays</em>', text: 'If nobody can catch a bad NPO, its best move is to keep the money. So donors hold back.' })
await wait(250)
await scrollToEl('No tools', 'button', { top: 84, ms: 1000 })
await tap('No tools', 'button', { hold: 500 })
await until(15.0, 'tsunagu preset')
caption({ n: 2, chapter: 'The trust game', title: 'Tranches and a stake make <em>honesty pay</em>', text: 'Tsunagu pays in small parts and makes the NPO put down a deposit. Now delivering is the better choice.' })
await wait(350)
await tap('Tsunagu', 'button', { exact: true, hold: 900 })
await scrollToEl('The NPO delivers if and only if', 'p', { top: 150, ms: 1000 })

// 19.6 Campaign detail
await until(19.6, 'campaigns nav')
await menuTo('Campaigns')
caption({ n: 3, chapter: 'Release in tranches', title: 'Money is <em>locked</em>, then paid in parts', text: 'Each part is released only after proof. Here the AI flagged a tranche: the same invoice was used twice.' })
await tap('View campaign', 'a', { hold: 450 })
await scrollToEl('Tranche 3', 'span', { top: 76, ms: 1300 })
await until(26.6, 'review')
caption({ n: 3, chapter: 'Release in tranches', title: 'Human validators <em>check the proof</em>', text: 'Three validators review the corrected evidence. Two approvals release the money and raise the Trust Badge score.' })
await tap('Run validator review', 'button', { hold: 300 })
await wait(3500)
await scrollToEl('Tranche 3', 'span', { top: 76, ms: 600 })

// 33.0 Donate
await until(33.0, 'donate')
await frame.evaluate(() => new Promise((done) => { const y0 = scrollY, t0 = performance.now(); const s = (t) => { const p = Math.min(1, (t - t0) / 700); scrollTo(0, y0 * (1 - p * (2 - p))); p < 1 ? requestAnimationFrame(s) : done() }; requestAnimationFrame(s) }))
caption({ n: 4, chapter: 'Donate', title: 'Giving takes <em>four taps</em>', text: 'Pick an amount, get a wallet and confirm. The money goes into escrow, not straight to the NPO.' })
await tap('Donate to this campaign', 'a', { hold: 500 })
await tap('¥10,000', 'button', { hold: 250 })
await tap('Create wallet', 'button', { hold: 350 })
await tap('Confirm donation', 'button', { hold: 300 })
await page.evaluate(() => window.stage.hideFinger())
await wait(2400)
caption({ n: 4, chapter: 'Donate', title: 'You get a receipt you can <em>track</em>', text: 'Follow your donation tranche by tranche on the campaign page.' })
await wait(1200)
await frame.evaluate(() => new Promise((done) => { const y0 = scrollY, t0 = performance.now(); const s = (t) => { const p = Math.min(1, (t - t0) / 500); scrollTo(0, y0 * (1 - p)); p < 1 ? requestAnimationFrame(s) : done() }; requestAnimationFrame(s) }))

// 44.0 Verify
await until(44.0, 'verify nav')
await menuTo('Verify')
caption({ n: 5, chapter: 'Verify', title: 'Records cannot be <em>quietly changed</em>', text: 'Change a single character of a certificate ID and the proof no longer matches the published root.' })
await scrollToEl('Step 3: tamper with it', 'h3', { top: 90, ms: 1100 })
await wait(300)
await tap('Change one character', 'button', { hold: 400 })

// 51.0 Governance
await until(51.0, 'gov nav')
await menuTo('Governance')
caption({ n: 6, chapter: 'Governance', title: 'The community <em>sets the rules</em>', text: 'Token holders vote. Try another voting method on the same ballots and the winner changes.' })
await scrollToEl('Try voting rules', 'h2', { top: 76, ms: 1000 })
await tap('Borda count', 'button', { hold: 700 })
await tap('Runoff', 'button', { hold: 300 }).catch(() => {})

// 56.6 Outro
await until(56.6, 'outro')
await page.evaluate(() => window.stage.end())
await until(60.4, 'end')

await cdp.send('Page.stopScreencast')
await Promise.all(pending)
writeFileSync(`${OUT}/stamps.json`, JSON.stringify({ t0: T0 / 1000, stamps }))
console.log(log.join('\n'))
console.log('frames', n)
await browser.close()
