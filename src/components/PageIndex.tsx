import { Link } from '@tanstack/react-router'
import { PAGES } from '../lib/pages'
import { ArrowRightIcon } from './Icons'
import { Card } from './ui/card'

export function PageIndex() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {PAGES.map((page) => (
        <Card asChild key={page.id} className="card-hover group p-5">
          <Link to={page.to} className="flex flex-col">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand">{page.no}</span>
              <span className="h-3 w-px bg-ink" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-ink-3 uppercase">
                {page.en}
              </span>
            </div>

            <h3 className="mt-3 text-lg font-semibold tracking-tight">{page.label}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{page.blurb}</p>

            <span className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-[10px] tracking-[0.1em] text-ink-3 uppercase transition group-hover:text-brand">
              打开
              <ArrowRightIcon className="size-3.5 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Card>
      ))}
    </div>
  )
}
