// Turns the dist-artifact build into one self-contained index.html,
// so it can be published as a Claude artifact (a single HTML document).
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'dist-artifact'
let html = readFileSync(join(dir, 'index.html'), 'utf8')

html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/g, (_, file) => {
  return `<style>${readFileSync(join(dir, file), 'utf8')}</style>`
})
const scripts = []
html = html.replace(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/g, (_, file) => {
  scripts.push(readFileSync(join(dir, file), 'utf8').replace(/<\/script/gi, '<\\/script'))
  return ''
})
html = html.replace(/<link rel="modulepreload"[^>]*>/g, '')
html = html.replace('</body>', () => scripts.map((s) => `<script type="module">${s}</script>`).join('\n') + '\n</body>')

writeFileSync(join(dir, 'index.html'), html)
console.log(`Single-file artifact written: ${dir}/index.html (${(html.length / 1024).toFixed(0)} KB)`)
