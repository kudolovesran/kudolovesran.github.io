import type { ReactElement } from 'react'
import type { PageId } from '../lib/pages'

const svgProps = {
  viewBox: '0 0 28 28',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'size-7',
}

function AboutIcon() {
  return (
    <svg {...svgProps}>
      <circle cx="14" cy="14" r="9.5" pathLength={1} />
      <path
        className="icon-needle"
        pathLength={1}
        d="M17.6 10.4 15.3 15.3 10.4 17.6 12.7 12.7Z"
      />
      <circle cx="14" cy="14" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function ExperienceIcon() {
  return (
    <svg {...svgProps}>
      <rect x="4" y="9.5" width="20" height="12.5" rx="2.5" pathLength={1} />
      <path
        className="icon-handle"
        pathLength={1}
        d="M10.5 9.5V8a2.5 2.5 0 0 1 2.5-2.5h2A2.5 2.5 0 0 1 17.5 8v1.5"
      />
      <path d="M4 14.5h20" pathLength={1} />
      <circle cx="14" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

function WorkIcon() {
  return (
    <svg {...svgProps}>
      <path
        className="icon-layer icon-layer-1"
        pathLength={1}
        d="M14 4.5 24 9.5 14 14.5 4 9.5Z"
      />
      <path
        className="icon-layer icon-layer-2"
        pathLength={1}
        d="M4 14.5 14 19.5 24 14.5"
      />
      <path
        className="icon-layer icon-layer-3"
        pathLength={1}
        d="M4 19.5 14 24.5 24 19.5"
      />
    </svg>
  )
}

function SkillsIcon() {
  return (
    <svg {...svgProps}>
      <path
        className="icon-spark"
        pathLength={1}
        d="M14 3.5c.8 5.6 3.9 8.7 9.5 9.5-5.6.8-8.7 3.9-9.5 9.5-.8-5.6-3.9-8.7-9.5-9.5C10.1 12.2 13.2 9.1 14 3.5Z"
      />
      <circle cx="21.5" cy="21.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function EducationIcon() {
  return (
    <svg {...svgProps}>
      <path d="M3 11 14 6l11 5-11 5Z" pathLength={1} />
      <path
        d="M7.5 13.2V18c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8v-4.8"
        pathLength={1}
      />
      <path className="icon-tassel" d="M23 11.5v5.2" pathLength={1} />
      <circle cx="23" cy="18.2" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

function ContactIcon() {
  return (
    <svg {...svgProps}>
      <rect x="3.5" y="7" width="21" height="14.5" rx="2.5" pathLength={1} />
      <path className="icon-flap" d="M4.8 9 14 15.6 23.2 9" pathLength={1} />
    </svg>
  )
}

const ICONS: Record<PageId, () => ReactElement> = {
  about: AboutIcon,
  experience: ExperienceIcon,
  work: WorkIcon,
  skills: SkillsIcon,
  education: EducationIcon,
  contact: ContactIcon,
}

export function PageIcon({ id }: { id: PageId }) {
  const Icon = ICONS[id]

  return (
    <span
      className="page-icon grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-soft text-brand"
      aria-hidden
    >
      <Icon />
    </span>
  )
}
