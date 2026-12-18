import { Link } from '@tanstack/react-router'
import { cn } from '../lib/cn'
import { PAGES } from '../lib/pages'
import { scrollToTop } from '../lib/scroll'
import { ArrowUpIcon } from './Icons'

export function PageNav({ activeId }: { activeId?: string }) {
  return (
    <div className="no-print sticky top-[calc(var(--nav-h)+28px)]">
      <p className="font-mono text-[10px] tracking-[0.2em] text-ink-3 uppercase">
        Index
      </p>

      <nav aria-label="页面导航" className="mt-3 border-l border-line">
        {PAGES.map((page) => {
          const active = page.id === activeId
          return (
            <Link
              key={page.id}
              to={page.to}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative -ml-px flex w-full items-baseline gap-1.5 border-l-2 py-1.5 pl-3 text-left text-sm transition',
                active
                  ? 'border-brand font-medium text-brand'
                  : 'border-transparent text-ink-3 hover:border-line-strong hover:text-ink',
              )}
            >
              {page.label}
              <span className="font-mono text-[10px] tracking-[0.1em] uppercase opacity-50">
                {page.en}
              </span>
            </Link>
          )
        })}
      </nav>

      <button
        type="button"
        onClick={scrollToTop}
        className="mt-6 flex items-center gap-1.5 text-xs text-ink-3 transition hover:text-ink"
      >
        <ArrowUpIcon className="size-3.5" />
        回到顶部
      </button>

      <p className="mt-8 font-mono text-[10px] leading-relaxed text-ink-3/70">
        提示：按 <span className="kbd">⌘</span> <span className="kbd">K</span> 打开命令面板
      </p>
    </div>
  )
}
