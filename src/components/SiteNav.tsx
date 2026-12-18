import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { resume } from '../data/resume'
import { cn } from '../lib/cn'
import { openPalette } from '../lib/palette'
import { findPageByPath, PAGES } from '../lib/pages'
import { useTheme } from '../lib/theme'
import { MenuIcon, MoonIcon, SearchIcon, SunIcon } from './Icons'
import { ScrollProgress } from './ScrollProgress'
import { ThemeMenu } from './ThemeMenu'
import { Button } from './ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from './ui/sheet'

const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent)

export function SiteNav() {
  const { resolved, toggleTheme } = useTheme()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const [menuOpen, setMenuOpen] = useState(false)
  const [marker, setMarker] = useState<{ left: number; width: number } | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const active = findPageByPath(pathname)?.id ?? null

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // 让下划线滑到当前页面，而不是每项各自淡入淡出
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const link = active
      ? nav.querySelector<HTMLElement>(`[data-nav-id="${active}"]`)
      : null
    if (!link) {
      setMarker(null)
      return
    }

    const sync = () => {
      setMarker({
        left: link.offsetLeft + 12,
        width: Math.max(link.offsetWidth - 24, 8),
      })
    }

    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [active, pathname])

  return (
    <header className="no-print site-header fixed inset-x-0 top-0 z-40">
      <div className="relative border-b border-line bg-canvas/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1152px] items-center gap-3 px-5 sm:px-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="返回简历首页"
          >
            <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-2 text-[13px] font-semibold text-white shadow-[0_6px_16px_-8px_var(--c-brand-glow)]">
              {resume.profile.name.slice(0, 1)}
            </span>
            <span className="flex items-baseline gap-2">
              <span className="text-[15px] font-semibold tracking-tight">
                {resume.profile.name}
              </span>
              <span className="hidden font-mono text-[11px] text-ink-3 sm:inline">
                {resume.profile.role}
              </span>
            </span>
          </Link>

          <nav
            ref={navRef}
            className="relative ml-4 hidden items-center gap-0.5 md:flex"
            aria-label="页面导航"
          >
            {PAGES.map((page) => {
              const on = active === page.id
              return (
                <Link
                  key={page.id}
                  to={page.to}
                  data-nav-id={page.id}
                  aria-current={on ? 'page' : undefined}
                  className={cn(
                    'group relative rounded-lg px-3 py-1.5 text-sm transition-colors duration-200',
                    on ? 'text-brand' : 'text-ink-2 hover:text-ink',
                  )}
                >
                  <span className="relative z-10">{page.label}</span>
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-lg bg-brand-soft opacity-0 transition-opacity duration-200 group-hover:opacity-70"
                  />
                </Link>
              )
            })}

            {marker && (
              <span
                aria-hidden
                className="nav-marker pointer-events-none absolute bottom-0 h-0.5 rounded-full bg-brand"
                style={{ left: marker.left, width: marker.width }}
              />
            )}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={openPalette}
              className="group flex items-center gap-2 rounded-full border border-line bg-surface/70 py-1.5 pr-2 pl-3 text-xs text-ink-3 transition hover:border-brand/50 hover:text-ink"
              aria-label="打开搜索面板"
            >
              <SearchIcon className="size-3.5" />
              <span className="hidden sm:inline">搜索</span>
              <span className="kbd hidden sm:inline-flex">
                {isMac ? '⌘' : 'Ctrl'} K
              </span>
            </button>

            <ThemeMenu />

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={resolved === 'dark' ? '切换到浅色主题' : '切换到深色主题'}
              title={resolved === 'dark' ? '浅色' : '深色'}
            >
              {resolved === 'dark' ? <SunIcon /> : <MoonIcon />}
            </Button>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="打开菜单"
                >
                  <MenuIcon />
                </Button>
              </SheetTrigger>

              <SheetContent aria-describedby={undefined}>
                <SheetTitle className="sr-only">页面导航</SheetTitle>

                <div className="flex items-center gap-2.5 border-b border-line px-5 py-4 pr-16">
                  <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-2 text-sm font-semibold text-white">
                    {resume.profile.name.slice(0, 1)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {resume.profile.name}
                    </p>
                    <p className="truncate font-mono text-[10px] text-ink-3">
                      {resume.profile.role}
                    </p>
                  </div>
                </div>

                <nav className="grid gap-1 p-3" aria-label="移动端导航">
                  {PAGES.map((page) => {
                    const on = active === page.id
                    return (
                      <Link
                        key={page.id}
                        to={page.to}
                        aria-current={on ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors duration-200',
                          on
                            ? 'bg-brand-soft text-brand'
                            : 'text-ink-2 hover:bg-soft hover:text-ink',
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="font-mono text-[10px] text-ink-3">
                            {page.no}
                          </span>
                          {page.label}
                        </span>
                        <span className="font-mono text-[10px] text-ink-3">
                          {page.en}
                        </span>
                      </Link>
                    )
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <ScrollProgress />
      </div>
    </header>
  )
}
