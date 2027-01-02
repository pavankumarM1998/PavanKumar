/** Geometry shared by the 3D scene and the still picture, so the two look alike. */
export type Vec3 = [number, number, number]

/** Spreads points evenly over a sphere. */
export function spherePoints(count: number, radius: number): Vec3[] {
  const turn = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) / count) * 2
    const ring = Math.sqrt(1 - y * y)
    return [Math.cos(turn * i) * ring * radius, y * radius, Math.sin(turn * i) * ring * radius]
  })
}

/** Repeatable "random" numbers, so the picture is the same on every visit. */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export const labels: { text: string; color: string; at: Vec3 }[] = [
  { text: 'SQL', color: '#00d5ff', at: [-2.2, 1.1, 0.5] },
  { text: 'Databricks', color: '#8b5cf6', at: [1.65, 1.6, 0.2] },
  { text: 'Fabric', color: '#00d5ff', at: [2.4, 0.1, 0.5] },
  { text: 'Power BI', color: '#5b93ff', at: [1.6, -1.6, 0.6] },
  { text: 'AI', color: '#8b5cf6', at: [-1.85, -1.3, 0.7] },
]
