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
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-ink-3 uppercase">
                <span className="text-brand">{page.no}</span>
                <span className="h-3 w-px bg-line-strong" />
                {page.en}
              </p>
              <h1 className="mt-2.5 text-3xl font-semibold tracking-tight sm:text-4xl">
                {page.label}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2">
                {page.blurb}
              </p>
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
                className="group flex min-w-0 items-center gap-2 text-sm text-ink-2 transition hover:text-brand"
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
                className="group flex min-w-0 items-center gap-2 text-right text-sm text-ink-2 transition hover:text-brand"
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
