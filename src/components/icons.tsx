import {
  Bell, ChartColumn, Cloud, Copy, Cpu, Database, FileText, Filter, Globe, History, Layers, MessagesSquare, Monitor, ScanText,
  Server, ShieldCheck, Smartphone, Sparkles, Star, Truck, Users, Workflow, type LucideIcon,
} from 'lucide-react'
import type { IconName } from '../types'

const icons: Record<IconName, LucideIcon> = {
  database: Database, layers: Layers, sparkles: Sparkles, chart: ChartColumn, chat: MessagesSquare, server: Server, filter: Filter,
  shield: ShieldCheck, monitor: Monitor, scan: ScanText, copy: Copy, cpu: Cpu, users: Users, truck: Truck, phone: Smartphone,
  globe: Globe, workflow: Workflow, cloud: Cloud, file: FileText, star: Star, history: History, bell: Bell,
}

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const Glyph = icons[name]
  return <Glyph size={size} strokeWidth={1.75} aria-hidden="true" />
}

/* Lucide no longer includes brand logos, so these two are drawn here. */
export const GitHubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)

export const LinkedInIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
)
