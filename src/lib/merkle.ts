// SHA-256 Merkle tree and membership proof. Pure functions, unit tested.
import { sha256Hex } from './hash.ts'

export { sha256Hex }

export interface ProofStep {
  sibling: string
  isLeft: boolean // true when the sibling sits on the left
}

/** Returns all levels: levels[0] = leaf hashes, last level = [root]. Duplicates the last node if a level is odd. */
export async function buildMerkleTree(leaves: string[]): Promise<string[][]> {
  let level = await Promise.all(leaves.map((leaf) => sha256Hex(leaf)))
  const levels = [level]
  while (level.length > 1) {
    const next: string[] = []
    for (let i = 0; i < level.length; i += 2) {
      const left = level[i]
      const right = level[i + 1] ?? left
      next.push(await sha256Hex(left + right))
    }
    levels.push(next)
    level = next
  }
  return levels
}

export function getProof(levels: string[][], index: number): ProofStep[] {
  const proof: ProofStep[] = []
  let i = index
  for (let l = 0; l < levels.length - 1; l++) {
    const level = levels[l]
    const isRightNode = i % 2 === 1
    const sibling = isRightNode ? level[i - 1] : (level[i + 1] ?? level[i])
    proof.push({ sibling, isLeft: isRightNode })
    i = Math.floor(i / 2)
  }
  return proof
}

export async function verifyProof(leaf: string, proof: ProofStep[], root: string): Promise<boolean> {
  let hash = await sha256Hex(leaf)
  for (const step of proof) {
    hash = await sha256Hex(step.isLeft ? step.sibling + hash : hash + step.sibling)
  }
  return hash === root
}
