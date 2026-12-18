import { Link } from '@tanstack/react-router'
import type { Project } from '../data/resume'
import { ArrowRightIcon } from './Icons'
import { Badge } from './ui/badge'
import { Card } from './ui/card'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card asChild className="card-hover group overflow-hidden">
      <Link
        to="/work/$slug"
        params={{ slug: project.slug }}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect()
          event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
          event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
        }}
        className="spotlight-card relative flex flex-col"
      >
        <span aria-hidden className="spotlight-glow" />

        <div
          className={`work-tone work-tone-${project.tone} relative h-24 overflow-hidden`}
        >
          <div className="dotgrid opacity-20" aria-hidden />
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-transparent"
          />
          <span className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.16em] text-white/85 uppercase">
            {project.year} · {project.role}
          </span>
          <span className="absolute right-4 bottom-2 text-3xl opacity-90 transition duration-300 group-hover:scale-110">
            {project.glyph}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col p-5">
          <h3 className="font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{project.tagline}</p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="chip">
                {tag}
              </Badge>
            ))}
          </div>

          <span className="mt-auto flex items-center gap-1.5 pt-4 text-[13px] text-ink-3 transition group-hover:text-brand">
            查看详情
            <ArrowRightIcon className="size-3.5 transition group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Card>
  )
}
