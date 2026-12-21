import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { resume } from '../data/resume'
import { cn } from '../lib/cn'
import { openPalette } from '../lib/palette'
import { findPageByPath, PAGES } from '../lib/pages'
import { HomeIcon, MenuIcon, SearchIcon } from './Icons'
import { ScrollProgress } from './ScrollProgress'
import { Button } from './ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from './ui/sheet'

const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent)

export function SiteNav() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const [menuOpen, setMenuOpen] = useState(false)
  const [marker, setMarker] = useState<{
    left: number
    width: number
    top: number
  } | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const active = findPageByPath(pathname)?.id ?? null

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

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
        left: link.offsetLeft + 14,
        width: Math.max(link.offsetWidth - 28, 8),
        top: link.offsetTop + link.offsetHeight - 2,
      })
    }

    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [active, pathname])

  return (
    <header className="no-print site-header fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08080b]/80 backdrop-blur-xl">
      <div className="relative">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="返回首页">
            <span className="grid size-8 place-items-center rounded-[10px] border border-white/25 bg-[linear-gradient(150deg,rgba(190,205,255,0.34),rgba(120,140,200,0.14))] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_14px_-8px_rgba(0,0,0,0.8)] backdrop-blur-md">
              <HomeIcon className="size-4" />
            </span>
            <span className="flex items-baseline gap-2">
              <span className="text-sm font-semibold tracking-tight text-white">
                {resume.profile.name}
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase sm:inline">
                {resume.profile.role} / 2026
              </span>
            </span>
          </Link>

          <nav
            ref={navRef}
            className="glass-panel relative hidden items-center gap-0.5 rounded-full px-2 py-1 md:flex"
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
                    'group relative rounded-full px-3.5 py-1.5 font-mono text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200',
                    on ? 'text-white' : 'text-white/45 hover:text-white',
                  )}
                >
                  {page.label}
                  <span
                    aria-hidden
                    className={cn(
                      'absolute inset-x-3.5 bottom-0.5 h-px origin-left bg-white/50 transition-transform duration-300',
                      on ? 'scale-x-0' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </Link>
              )
            })}

            {marker && (
              <span
                aria-hidden
                className="nav-marker pointer-events-none absolute left-0 h-[2px] bg-[#ff6b2c]"
                style={{
                  width: marker.width,
                  top: marker.top,
                  transform: `translate3d(${marker.left}px, 0, 0)`,
                }}
              />
            )}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={openPalette}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-transparent py-1.5 pr-2 pl-3 font-mono text-[10px] font-semibold tracking-[0.1em] text-white/45 uppercase transition hover:border-white/40 hover:text-white"
              aria-label="打开搜索面板"
            >
              <SearchIcon className="size-3.5" />
              <span className="hidden sm:inline">搜索</span>
              <span className="kbd hidden border-white/15 bg-white/5 text-white/40 sm:inline-flex">
                {isMac ? '⌘' : 'Ctrl'} K
              </span>
            </button>

            <Button
              asChild
              variant="outline"
              className="hidden h-9 rounded-full border-white/20 bg-transparent px-4 font-mono text-[10px] font-semibold tracking-[0.1em] text-white/65 hover:border-white/60 hover:bg-white/5 hover:text-white sm:inline-flex"
            >
              <Link to="/print" search={{ auto: true }}>
                下载 PDF
              </Link>
            </Button>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white/60 hover:text-white md:hidden"
                  aria-label="打开菜单"
                >
                  <MenuIcon />
                </Button>
              </SheetTrigger>

              <SheetContent aria-describedby={undefined}>
                <SheetTitle className="sr-only">页面导航</SheetTitle>

                <div className="flex items-center gap-2.5 border-b border-white/10 px-5 py-4 pr-16">
                  <span className="grid size-9 place-items-center rounded-[11px] border border-white/25 bg-[linear-gradient(150deg,rgba(190,205,255,0.34),rgba(120,140,200,0.14))] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_14px_-8px_rgba(0,0,0,0.8)] backdrop-blur-md">
                    <HomeIcon className="size-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {resume.profile.name}
                    </p>
                    <p className="truncate font-mono text-[10px] tracking-[0.12em] text-white/40 uppercase">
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
                          'flex items-center justify-between border-l-2 px-3 py-2.5 text-sm transition-colors duration-200',
                          on
                            ? 'border-brand text-white'
                            : 'border-transparent text-white/50 hover:border-white/20 hover:text-white',
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="font-mono text-[10px] text-white/30">
                            {page.no}
                          </span>
                          {page.label}
                        </span>
                        <span className="font-mono text-[10px] text-white/30">
                          {page.en}
                        </span>
                      </Link>
                    )
                  })}
                </nav>

                <div className="mt-auto border-t border-white/10 p-4">
                  <Link
                    to="/print"
                    search={{ auto: true }}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center rounded-full border border-white/20 py-2.5 font-mono text-[11px] tracking-[0.1em] text-white/70 uppercase transition hover:border-white/50 hover:text-white"
                  >
                    下载 PDF
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <ScrollProgress />
      </div>
    </header>
  )
}
