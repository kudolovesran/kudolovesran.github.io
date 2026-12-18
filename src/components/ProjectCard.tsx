import { Link } from '@tanstack/react-router'
import type { Project } from '../data/resume'
import { ArrowRightIcon } from './Icons'
import { Badge } from './ui/badge'
import { Card } from './ui/card'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card asChild className="glass-card card-hover group overflow-hidden">
      <Link
        to="/work/$slug"
        params={{ slug: project.slug }}
        className="relative flex flex-col"
      >
        <div
          className={`work-tone work-tone-${project.tone} relative h-24 overflow-hidden`}
        >
          <span className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.16em] uppercase">
            {project.year} / {project.role}
          </span>
          <span className="absolute right-4 bottom-2 text-3xl opacity-90 transition duration-300 group-hover:scale-110">
            {project.glyph}
          </span>
          <span
            aria-hidden
            className="absolute top-3 right-3 size-2 border border-white/60"
          />
          <span
            aria-hidden
            className="absolute bottom-3 left-3 size-2 border border-white/60"
          />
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

          <span className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-[10px] tracking-[0.1em] text-ink-3 uppercase transition group-hover:text-brand">
            查看详情
            <ArrowRightIcon className="size-3.5 transition group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Card>
  )
}
