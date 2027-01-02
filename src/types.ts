export type IconName =
  | 'database' | 'layers' | 'sparkles' | 'chart' | 'chat' | 'server' | 'filter' | 'shield' | 'monitor' | 'scan'
  | 'copy' | 'cpu' | 'users' | 'truck' | 'phone' | 'globe' | 'workflow' | 'cloud' | 'file' | 'star' | 'history' | 'bell'

export interface FlowStep {
  label: string
  detail: string
  icon: IconName
}

export interface ProjectImage {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export type ProjectCategory = 'data' | 'bi' | 'ai'
export type StatusTone = 'live' | 'open' | 'work' | 'progress'

export interface Project {
  slug: string
  title: string
  tagline: string
  featured: boolean
  categories: ProjectCategory[]
  status: { label: string; tone: StatusTone }
  highlights: string[]
  stack: string[]
  problem: string
  objective: string
  architecture: string
  flow: FlowStep[]
  implementation: string[]
  challenges: { challenge: string; solution: string }[]
  /** Leave out when there is nothing measured or verified to report. */
  results?: string[]
  /** What a reader should know before relying on this page. */
  note?: string
  images?: ProjectImage[]
  chart?: 'veyro-regions'
  links: { label: string; href: string; kind: 'demo' | 'code' | 'report' }[]
}

export interface Role {
  company: string
  title: string
  start: string
  end: string
  location: string
  summary: string
  contributions: string[]
  achievements: string[]
  tools: string[]
}

export interface Skill {
  name: string
  /** Position in the desktop network, in percent of its width and height. */
  x: number
  y: number
  related: string[]
  usedIn: { label: string; slug?: string }[]
}

export interface SkillCategory {
  id: string
  name: string
  x: number
  y: number
  color: string
  skills: Skill[]
}

export interface ArchitectureStage {
  name: string
  icon: IconName
  purpose: string
  activities: string[]
  tools: string[]
  example: string
}

export interface Metric {
  value: number
  suffix: string
  label: string
  source: string
}

export interface Certification {
  name: string
  issuer: string
  code: string
  /** What the exam or course covers, in one sentence. */
  covers: string
  href: string
}
