import { labels, seeded, spherePoints } from './shape'

const scale = 78
const center = 250
const sphere = spherePoints(420, 1.28).filter((p) => p[2] > -0.35)
const random = seeded(11)
const nodes = spherePoints(13, 1).map(([x, y]) => {
  const r = 2.05 + random() * 0.7
  return { x: center + x * r * scale, y: center - y * r * scale * 0.92 }
})
/** The dots, grouped by depth. Each group is one path, which is much cheaper to draw than hundreds of circles. */
const depths = [0, 1, 2, 3].map((level) => {
  const z = -0.1 + level * 0.4
  const dots = sphere.filter((p) => Math.min(3, Math.max(0, Math.floor((p[2] + 0.35) / 0.41))) === level)
  return {
    width: (0.8 + (z + 0.4) * 0.62) * 2,
    opacity: 0.35 + (z + 0.35) * 0.4,
    path: dots.map(([x, y]) => `M${(center + x * scale).toFixed(1)} ${(center - y * scale).toFixed(1)}h0`).join(''),
  }
})
const at = (x: number, y: number) => ({ x: center + x * scale, y: center - y * scale })

/** The still version of the 3D scene: for phones, slow devices, reduced motion, and while the 3D loads. */
export default function StaticScene() {
  return (
    <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id="core-glow">
          <stop offset="0" stopColor="#246bfd" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#246bfd" stopOpacity="0.16" />
          <stop offset="1" stopColor="#246bfd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="core-ink" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#00d5ff" /><stop offset="0.6" stopColor="#4c86ff" /><stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <circle cx={center} cy={center} r="215" fill="url(#core-glow)" />
      {[[222, 74, -24], [196, 58, 32], [168, 150, 76]].map(([rx, ry, turn]) => (
        <ellipse key={turn} cx={center} cy={center} rx={rx} ry={ry} transform={`rotate(${turn} ${center} ${center})`} fill="none" stroke="#5b93ff" strokeOpacity="0.38" />
      ))}
      <g stroke="#6ea8ff" strokeOpacity="0.28">
        {nodes.map((n, i) => {
          const next = nodes[(i + 5) % nodes.length]
          return <g key={i}><line x1={n.x} y1={n.y} x2={center} y2={center} /><line x1={n.x} y1={n.y} x2={next.x} y2={next.y} strokeOpacity="0.14" /></g>
        })}
      </g>
      <circle cx={center} cy={center} r={1.28 * scale} fill="#0a1428" fillOpacity="0.82" />
      <g fill="none" stroke="url(#core-ink)" strokeLinecap="round">
        {depths.map(({ width, opacity, path }) => <path key={width} d={path} strokeWidth={width} strokeOpacity={opacity} />)}
      </g>
      {nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={i % 3 ? 3 : 4.5} fill={i % 2 ? '#00d5ff' : '#a78bfa'} />)}
      {labels.map(({ text, color, at: [x, y] }) => {
        const p = at(x, y)
        const width = text.length * 11 + 34
        return (
          <g key={text} transform={`translate(${p.x - width / 2} ${p.y - 18})`}>
            <rect width={width} height="36" rx="11" fill="#0d1830" stroke={color} strokeOpacity="0.75" />
            <text x={width / 2} y="24" textAnchor="middle" fill="#eaf2ff" fontSize="17" fontWeight="600" fontFamily="var(--font-display)">{text}</text>
          </g>
        )
      })}
    </svg>
  )
}
