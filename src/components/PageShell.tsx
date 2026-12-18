import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { PAGES, type PageMeta } from '../lib/pages'
import { PageIcon } from './PageIcon'
import { PageNav } from './PageNav'
import { ArrowLeftIcon, ArrowRightIcon } from './Icons'

type PageShellProps = {
  page: PageMeta
  children: ReactNode
}

export function PageShell({ page, children }: PageShellProps) {
  const index = PAGES.findIndex((item) => item.id === page.id)
  const prev = index > 0 ? PAGES[index - 1] : undefined
  const next = index < PAGES.length - 1 ? PAGES[index + 1] : undefined

  return (
    <div className="mx-auto max-w-[1152px] px-5 pt-10 pb-20 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_200px] lg:gap-16">
        <div className="min-w-0">
          <header className="rise mb-8 flex items-start gap-4">
            <PageIcon id={page.id} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-ink-3 uppercase">
                <span className="text-brand">{page.no}</span>
                <span className="h-3 w-px bg-ink" />
                {page.en}
              </p>
              <h1 className="mt-2 text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
                {page.label}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-2">
                {page.blurb}
              </p>

              <div className="mt-5 flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-ink-3 uppercase">
                <span className="size-2 border border-brand" aria-hidden />
                <span className="h-px w-14 bg-ink" aria-hidden />
                <span>{page.no} / SECTION</span>
                <span className="h-px flex-1 bg-line" aria-hidden />
              </div>
            </div>
          </header>

          <div className="page-in space-y-6">{children}</div>

          <nav
            aria-label="翻页"
            className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6"
          >
            {prev ? (
              <Link
                to={prev.to}
                className="group flex min-w-0 items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-ink-2 uppercase transition hover:text-brand"
              >
                <ArrowLeftIcon className="size-4 shrink-0 transition group-hover:-translate-x-0.5" />
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-wider text-ink-3">
                    上一页
                  </span>
                  <span className="truncate">{prev.label}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link
                to={next.to}
                className="group flex min-w-0 items-center gap-2 text-right font-mono text-[10px] tracking-[0.1em] text-ink-2 uppercase transition hover:text-brand"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-wider text-ink-3">
                    下一页
                  </span>
                  <span className="truncate">{next.label}</span>
                </span>
                <ArrowRightIcon className="size-4 shrink-0 transition group-hover:translate-x-0.5" />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>

        <aside className="hidden lg:block">
          <PageNav activeId={page.id} />
        </aside>
      </div>
    </div>
  )
}
