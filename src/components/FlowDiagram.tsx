import type { FlowStep } from '../types'
import { Icon } from './icons'

const Connector = ({ vertical }: { vertical: boolean }) => (
  <svg
    className={vertical ? 'h-7 w-10 shrink-0 md:hidden' : 'hidden h-10 w-0 min-w-3 flex-1 md:block'}
    viewBox={vertical ? '0 0 40 28' : '0 0 60 40'}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d={vertical ? 'M20 0V28' : 'M0 20H60'}
      className="flow-line"
      fill="none"
      stroke="#00d5ff"
      strokeWidth="1.5"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
)

/** The path data takes through a project, in full size on a case study page. */
export function FlowDiagram({ steps, label }: { steps: FlowStep[]; label: string }) {
  return (
    <ol aria-label={label} className="flex flex-col md:flex-row md:items-start">
      {steps.map((step, i) => (
        <li key={step.label} className={`flex flex-col md:flex-row ${i ? 'md:flex-1' : ''}`}>
          {i > 0 && <><Connector vertical /><Connector vertical={false} /></>}
          <div className="flex items-center gap-4 md:w-28 md:flex-col md:gap-3 md:text-center lg:w-32">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan/35 bg-panel text-cyan"><Icon name={step.icon} /></span>
            <span>
              <strong className="block text-sm leading-snug font-semibold">{step.label}</strong>
              <span className="mt-1 block text-sm leading-snug text-muted">{step.detail}</span>
            </span>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** The same path, small, as the picture on a project card. */
export function FlowPicture({ steps }: { steps: FlowStep[] }) {
  return (
    <div aria-hidden="true" className="flex w-full items-center">
      {steps.map((step, i) => (
        <div key={step.label} className={`flex items-center ${i ? 'flex-1' : ''}`}>
          {i > 0 && (
            <svg className="h-4 w-0 min-w-2 flex-1" viewBox="0 0 60 16" preserveAspectRatio="none">
              <path d="M0 8H60" className="flow-line" stroke="#00d5ff" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
          <span className={`grid size-11 shrink-0 place-items-center rounded-2xl border bg-ink/80 sm:size-14 ${i === steps.length - 1 ? 'border-violet/70 text-[#c4b5fd]' : 'border-blue/60 text-cyan'}`}>
            <Icon name={step.icon} size={22} />
          </span>
        </div>
      ))}
    </div>
  )
}
