// Checks that en.ts and ja.ts have exactly the same keys and no empty values.
import { en } from '../src/i18n/en.ts'
import { ja } from '../src/i18n/ja.ts'

const enKeys = Object.keys(en)
const jaKeys = Object.keys(ja)
const missingInJa = enKeys.filter((k) => !(k in ja))
const missingInEn = jaKeys.filter((k) => !(k in en))
const empty = [
  ...enKeys.filter((k) => !(en as Record<string, string>)[k]?.trim()).map((k) => `en:${k}`),
  ...jaKeys.filter((k) => !(ja as Record<string, string>)[k]?.trim()).map((k) => `ja:${k}`),
]
const emDash = [
  ...enKeys.filter((k) => (en as Record<string, string>)[k].includes('—')).map((k) => `en:${k}`),
  ...jaKeys.filter((k) => (ja as Record<string, string>)[k].includes('—')).map((k) => `ja:${k}`),
]

if (missingInJa.length || missingInEn.length || empty.length || emDash.length) {
  if (missingInJa.length) console.error('Missing in ja.ts:', missingInJa)
  if (missingInEn.length) console.error('Missing in en.ts:', missingInEn)
  if (empty.length) console.error('Empty values:', empty)
  if (emDash.length) console.error('Em dashes found:', emDash)
  process.exit(1)
}
console.log(`i18n check passed: ${enKeys.length} keys in both languages.`)
