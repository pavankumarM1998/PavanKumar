import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import type { SceneTier } from '../lib/device'
import { labels, seeded, spherePoints } from './shape'

const cyan = new THREE.Color('#00d5ff')
const blue = new THREE.Color('#246bfd')
const violet = new THREE.Color('#8b5cf6')
const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending } as const

/** A soft round light, used for glows, nodes and moving data. */
function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const ctx = canvas.getContext('2d')!
  const fill = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  fill.addColorStop(0, 'rgba(255,255,255,1)')
  fill.addColorStop(0.25, 'rgba(255,255,255,.55)')
  fill.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = fill
  ctx.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(canvas)
}

function labelTexture(text: string, color: string) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  const font = '600 52px "Space Grotesk Variable", system-ui, sans-serif'
  ctx.font = font
  canvas.width = Math.ceil(ctx.measureText(text).width) + 88
  canvas.height = 112
  ctx.font = font
  ctx.fillStyle = 'rgba(13,24,48,.92)'
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(4, 4, canvas.width - 8, 104, 34)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#eaf2ff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, canvas.width / 2, 58)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return { texture, ratio: canvas.width / canvas.height }
}

const coreShader = {
  vertexShader: `
    uniform float uTime; uniform float uSize; varying float vFront; varying float vMix;
    void main() {
      vec3 n = normalize(position);
      float wave = sin(n.x * 5.0 + uTime * 0.8) * sin(n.y * 6.0 - uTime * 0.6) * sin(n.z * 4.0 + uTime * 0.5);
      vec4 mv = modelViewMatrix * vec4(position + n * wave * 0.09, 1.0);
      vFront = (normalMatrix * n).z * 0.5 + 0.5;
      vMix = clamp(n.y * 0.5 + 0.5 + wave * 0.35, 0.0, 1.0);
      gl_PointSize = uSize * (0.45 + vFront) * (6.0 / -mv.z);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uLow; varying float vFront; varying float vMix;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      if (d > 0.5) discard;
      vec3 c = vMix > 0.5 ? mix(uMid, uTop, (vMix - 0.5) * 2.0) : mix(uLow, uMid, vMix * 2.0);
      gl_FragColor = vec4(c * 1.25, smoothstep(0.5, 0.1, d) * (0.08 + vFront * vFront));
    }`,
}

const rimShader = {
  vertexShader: `
    varying vec3 vNormal; varying vec3 vView;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal); vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    uniform vec3 uColor; varying vec3 vNormal; varying vec3 vView;
    void main() { gl_FragColor = vec4(uColor, pow(1.0 - max(dot(vNormal, vView), 0.0), 3.2) * 0.75); }`,
}

function Core({ count }: { count: number }) {
  const positions = useMemo(() => new Float32Array(spherePoints(count, 1.28).flat()), [count])
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 5 * Math.min(devicePixelRatio, 1.75) }, uTop: { value: cyan }, uMid: { value: blue }, uLow: { value: violet } }),
    [],
  )
  const rim = useMemo(() => ({ uColor: { value: new THREE.Color('#2f7bff') } }), [])
  useFrame((state) => { uniforms.uTime.value = state.clock.elapsedTime })
  return (
    <>
      <mesh renderOrder={-1}>
        <sphereGeometry args={[1.2, 48, 32]} />
        <meshBasicMaterial color="#081122" transparent opacity={0.8} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.24, 48, 32]} />
        <shaderMaterial {...rimShader} uniforms={rim} {...additive} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial color="#3f7dff" wireframe opacity={0.09} {...additive} />
      </mesh>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <shaderMaterial {...coreShader} uniforms={uniforms} {...additive} />
      </points>
    </>
  )
}

/** Floating nodes, joined to each other and to the core like a small neural network, with data moving along the links. */
function Network({ count, glow }: { count: number; glow: THREE.Texture }) {
  const lines = useRef<THREE.BufferGeometry>(null)
  const dots = useRef<THREE.BufferGeometry>(null)
  const pulses = useRef<THREE.BufferGeometry>(null)
  const net = useMemo(() => {
    const random = seeded(23)
    const base = spherePoints(count, 1).map(([x, y, z]) => {
      const r = 2 + random() * 0.95
      return new THREE.Vector3(x * r, y * r * 0.9, z * r)
    })
    const links: [number, number][] = [] // -1 is the core
    base.forEach((point, i) => {
      if (i % 2 === 0) links.push([i, -1])
      base
        .map((other, j) => ({ j, d: point.distanceTo(other) }))
        .filter(({ j }) => j > i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2)
        .forEach(({ j }) => links.push([i, j]))
    })
    const colors = new Float32Array(count * 3)
    base.forEach((_, i) => [cyan, violet, blue][i % 3].toArray(colors, i * 3))
    return { base, links, now: base.map((p) => p.clone()), colors, linePositions: new Float32Array(links.length * 6), dotPositions: new Float32Array(count * 3), pulsePositions: new Float32Array(links.length * 3) }
  }, [count])
  const a = useMemo(() => new THREE.Vector3(), [])
  const b = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    net.now.forEach((p, i) => {
      p.copy(net.base[i])
      p.x += Math.sin(t * 0.5 + i * 1.7) * 0.07
      p.y += Math.cos(t * 0.42 + i * 2.3) * 0.09
      p.toArray(net.dotPositions, i * 3)
    })
    net.links.forEach(([from, to], i) => {
      a.copy(net.now[from])
      if (to < 0) b.copy(a).setLength(1.28)
      else b.copy(net.now[to])
      a.toArray(net.linePositions, i * 6)
      b.toArray(net.linePositions, i * 6 + 3)
      b.lerp(a, 1 - ((t * 0.28 + i * 0.37) % 1)).toArray(net.pulsePositions, i * 3)
    })
    for (const ref of [lines, dots, pulses]) if (ref.current) ref.current.attributes.position.needsUpdate = true
  })

  return (
    <>
      <lineSegments frustumCulled={false}>
        <bufferGeometry ref={lines}><bufferAttribute attach="attributes-position" args={[net.linePositions, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#5f9bff" opacity={0.26} {...additive} />
      </lineSegments>
      <points frustumCulled={false}>
        <bufferGeometry ref={dots}>
          <bufferAttribute attach="attributes-position" args={[net.dotPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[net.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial map={glow} size={0.42} vertexColors {...additive} />
      </points>
      <points frustumCulled={false}>
        <bufferGeometry ref={pulses}><bufferAttribute attach="attributes-position" args={[net.pulsePositions, 3]} /></bufferGeometry>
        <pointsMaterial map={glow} size={0.17} color="#d8f6ff" {...additive} />
      </points>
    </>
  )
}

const orbits = [
  { radius: 2.2, tilt: [1.25, 0.2, 0.35], speed: 0.34, color: '#00d5ff' },
  { radius: 2.62, tilt: [1.05, -0.55, -0.3], speed: -0.25, color: '#5b93ff' },
  { radius: 3.02, tilt: [1.42, 0.5, 0.1], speed: 0.18, color: '#8b5cf6' },
] as const

/** Circular pathways with a few packets of data travelling on each. */
function Orbits({ glow }: { glow: THREE.Texture }) {
  const riders = useRef<(THREE.Group | null)[]>([])
  const circle = useMemo(() => new Float32Array(Array.from({ length: 160 }, (_, i) => [Math.cos((i / 160) * Math.PI * 2), Math.sin((i / 160) * Math.PI * 2), 0]).flat()), [])
  useFrame(({ clock }) => riders.current.forEach((g, i) => { if (g) g.rotation.z = clock.elapsedTime * orbits[i].speed }))
  return orbits.map(({ radius, tilt, color }, i) => (
    <group key={radius} rotation={[...tilt]} scale={radius}>
      <lineLoop>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[circle, 3]} /></bufferGeometry>
        <lineBasicMaterial color={color} opacity={0.34} {...additive} />
      </lineLoop>
      <group ref={(g) => { riders.current[i] = g }}>
        {[0, 2.1, 4.2].map((angle) => (
          <sprite key={angle} position={[Math.cos(angle), Math.sin(angle), 0]} scale={0.34 / radius}>
            <spriteMaterial map={glow} color={color} {...additive} />
          </sprite>
        ))}
      </group>
    </group>
  ))
}

function Dust({ count, glow }: { count: number; glow: THREE.Texture }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const random = seeded(7)
    return new Float32Array(spherePoints(count, 1).flatMap(([x, y, z]) => {
      const r = 3 + random() * 3.4
      return [x * r, y * r * 0.75, z * r]
    }))
  }, [count])
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y -= delta * 0.025 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial map={glow} size={0.07} color="#9cc4ff" opacity={0.75} {...additive} />
    </points>
  )
}

function Labels() {
  const group = useRef<THREE.Group>(null)
  const items = useMemo(() => labels.map((l) => ({ ...l, ...labelTexture(l.text, l.color) })), [])
  useEffect(() => () => items.forEach((i) => i.texture.dispose()), [items])
  useFrame(({ clock }) => group.current?.children.forEach((s, i) => { s.position.y = items[i].at[1] + Math.sin(clock.elapsedTime * 0.7 + i * 1.6) * 0.1 }))
  return (
    <group ref={group}>
      {items.map(({ text, texture, ratio, at }) => (
        <sprite key={text} position={at} scale={[0.44 * ratio, 0.44, 1]} renderOrder={5}>
          <spriteMaterial map={texture} transparent depthWrite={false} depthTest={false} />
        </sprite>
      ))}
    </group>
  )
}

/** Turns slowly, leans toward the pointer, moves with the scroll, and grows into place at the start. */
function Rig({ children, overlay, onSlow }: { children: ReactNode; overlay: ReactNode; onSlow: () => void }) {
  const lean = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const timing = useRef({ frames: 0, time: 0, done: false })
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') pointer.current = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 }
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])
  useFrame(({ clock }, delta) => {
    if (!lean.current || !spin.current) return
    const check = timing.current
    if (!check.done && clock.elapsedTime > 1.5) {
      check.frames += 1
      check.time += delta
      if (check.time > 2.5) {
        check.done = true
        if (check.frames / check.time < 22) onSlow()
      }
    }
    const step = Math.min(delta, 0.05)
    const scrolled = Math.min(scrollY / innerHeight, 1)
    const entrance = 1 - Math.pow(1 - Math.min(clock.elapsedTime / 1.8, 1), 4)
    const { damp } = THREE.MathUtils
    lean.current.rotation.x = damp(lean.current.rotation.x, pointer.current.y * 0.22 + scrolled * 0.5, 3, step)
    lean.current.rotation.y = damp(lean.current.rotation.y, pointer.current.x * 0.32, 3, step)
    lean.current.position.x = damp(lean.current.position.x, pointer.current.x * 0.12, 3, step)
    lean.current.position.y = scrolled * 1.1
    lean.current.scale.setScalar((0.55 + 0.45 * entrance) * (1 - scrolled * 0.22))
    spin.current.rotation.y += step * 0.11
  })
  return <group ref={lean}><group ref={spin}>{children}</group>{overlay}</group>
}

export default function DataScene({ tier, onReady, onSlow }: { tier: Exclude<SceneTier, 'static'>; onReady: () => void; onSlow: () => void }) {
  const holder = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const glow = useMemo(glowTexture, [])
  const high = tier === 'high'
  useEffect(() => {
    // Nothing is drawn while the scene is off screen.
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (holder.current) observer.observe(holder.current)
    return () => { observer.disconnect(); glow.dispose() }
  }, [glow])
  return (
    <div ref={holder} className="h-full w-full">
      <Canvas
        flat
        dpr={[1, high ? 1.75 : 1.25]}
        camera={{ position: [0, 0, 8.4], fov: 46 }}
        gl={{ antialias: high, alpha: true, powerPreference: 'high-performance' }}
        frameloop={visible ? 'always' : 'never'}
        onCreated={onReady}
        style={{ pointerEvents: 'none' }}
      >
        <Rig onSlow={onSlow} overlay={<Labels />}>
          <sprite scale={6.4}><spriteMaterial map={glow} color="#1d56d8" opacity={0.42} {...additive} /></sprite>
          <Core count={high ? 2600 : 1100} />
          <Network count={high ? 20 : 12} glow={glow} />
          <Orbits glow={glow} />
          <Dust count={high ? 520 : 180} glow={glow} />
        </Rig>
      </Canvas>
    </div>
  )
}
