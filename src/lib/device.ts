export type SceneTier = 'high' | 'low' | 'static'

interface NavigatorHints extends Navigator {
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

function hasHardwareWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return gl !== null
  } catch {
    return false
  }
}

/** Decides how much 3D a device gets. Phones, slow devices and reduced motion get the still picture. */
export function pickSceneTier(): SceneTier {
  const nav = navigator as NavigatorHints
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || innerWidth < 768) return 'static'
  if (nav.connection?.saveData || (nav.hardwareConcurrency ?? 4) < 4 || (nav.deviceMemory ?? 4) < 4) return 'static'
  if (!hasHardwareWebGL()) return 'static'
  return innerWidth < 1100 || matchMedia('(pointer: coarse)').matches ? 'low' : 'high'
}
