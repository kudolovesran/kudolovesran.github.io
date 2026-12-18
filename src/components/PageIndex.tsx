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
              <span className="font-mono text-[11px] text-brand">{page.no}</span>
              <span className="h-3 w-px bg-line-strong" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-ink-3 uppercase">
                {page.en}
              </span>
            </div>

            <h3 className="mt-3 text-base font-semibold tracking-tight">{page.label}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{page.blurb}</p>

            <span className="mt-auto flex items-center gap-1.5 pt-4 text-[12px] text-ink-3 transition group-hover:text-brand">
              打开
              <ArrowRightIcon className="size-3.5 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Card>
      ))}
    </div>
  )
}
