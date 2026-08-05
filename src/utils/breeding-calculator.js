export function predictOffspring(a, b) {
  // Egyszerű példa: az utód statjai a szülők átlagai +/- kis véletlen
  const avg = {}
  const statsKeys = new Set([...Object.keys(a.stats || {}), ...Object.keys(b.stats || {})])
  statsKeys.forEach(k => {
    const av = Math.round(((a.stats[k] || 0) + (b.stats[k] || 0)) / 2)
    const variance = Math.round(Math.max(1, av * 0.1))
    const val = av + Math.floor((Math.random() * (variance * 2 + 1)) - variance)
    avg[k] = Math.max(0, val)
  })

  return {
    name: `${a.name}-${b.name} utód`,
    stats: avg,
    probability: 0.5
  }
}
