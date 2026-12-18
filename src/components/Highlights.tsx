import { Link } from '@tanstack/react-router'
import type { Highlight } from '../data/resume'
import { findPage } from '../lib/pages'
import { ArrowRightIcon } from './Icons'
import { Card } from './ui/card'
import { BlurFade } from './magic/blur-fade'

export function Highlights({ items }: { items: Highlight[] }) {
  return (
    <div className="no-print mx-auto max-w-[1152px] px-5 pt-8 pb-14 sm:px-6">
      <div className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-ink-3 uppercase">
        <span>At a glance</span>
        <span className="h-px flex-1 bg-line" />
        <span>{items.length} highlights</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => {
          const to = findPage(item.target)?.to ?? '/'
          return (
            <BlurFade key={item.title} delay={index * 0.05} className="h-full">
              <Card asChild className="card-hover group h-full p-5">
                <Link to={to} className="block h-full text-left">
                  <span className="grid size-9 place-items-center border border-ink bg-canvas text-base">
                    {item.icon}
                  </span>
                  <h3 className="mt-4 text-sm font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">
                    {item.description}
                  </p>
                  <span className="mt-3 flex items-center gap-1 font-mono text-[10px] tracking-[0.1em] text-ink-3 uppercase transition group-hover:text-ink">
                    查看
                    <ArrowRightIcon className="size-3 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Card>
            </BlurFade>
          )
        })}
      </div>
    </div>
  )
}
