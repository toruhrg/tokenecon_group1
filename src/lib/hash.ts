// SHA-256 helpers (Web Crypto API) and fake address helpers for the demo.

export async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

/** A fake wallet address: "0x" + the first 40 hex characters of SHA-256(seed). */
export async function fakeAddress(seed: string): Promise<string> {
  return '0x' + (await sha256Hex(seed)).slice(0, 40)
}

/** A new random demo wallet, created from a random seed hashed with SHA-256. */
export async function randomWallet(): Promise<string> {
  const seed = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16)).join('')
  return fakeAddress('demo-wallet:' + seed)
}

/** Deterministic fake address for seed data (not cryptographic, sync). */
export function pseudoAddress(seed: string): string {
  let h = 0x811c9dc5
  let out = ''
  for (let round = 0; out.length < 40; round++) {
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i) + round
      h = Math.imul(h, 0x01000193) >>> 0
    }
    out += h.toString(16).padStart(8, '0')
  }
  return '0x' + out.slice(0, 40)
}

export function shortHex(hex: string, head = 6, tail = 4): string {
  return hex.length <= head + tail + 1 ? hex : `${hex.slice(0, head)}…${hex.slice(-tail)}`
}
