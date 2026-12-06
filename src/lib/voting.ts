// Three voting rules on ranked ballots (Lecture 6 example).
export interface BallotGroup {
  count: number
  ranking: string[] // best first
}

export function tally(ballots: BallotGroup[], candidates: string[]) {
  const first: Record<string, number> = Object.fromEntries(candidates.map((c) => [c, 0]))
  const borda: Record<string, number> = Object.fromEntries(candidates.map((c) => [c, 0]))
  for (const b of ballots) {
    first[b.ranking[0]] += b.count
    b.ranking.forEach((c, i) => (borda[c] += b.count * (candidates.length - 1 - i)))
  }
  const top = (scores: Record<string, number>) => candidates.reduce((a, c) => (scores[c] > scores[a] ? c : a))
  const finalists = [...candidates].sort((a, b) => first[b] - first[a]).slice(0, 2)
  const runoff: Record<string, number> = Object.fromEntries(finalists.map((c) => [c, 0]))
  for (const b of ballots) {
    const pick = b.ranking.find((c) => finalists.includes(c))!
    runoff[pick] += b.count
  }
  return {
    majority: { scores: first, winner: top(first) },
    borda: { scores: borda, winner: top(borda) },
    runoff: { scores: runoff, winner: runoff[finalists[0]] >= runoff[finalists[1]] ? finalists[0] : finalists[1] },
  }
}
