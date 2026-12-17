import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { resume } from '../data/resume'
import { cn } from '../lib/cn'
import { openPalette } from '../lib/palette'
import { findPageByPath, PAGES } from '../lib/pages'
import { useTheme } from '../lib/theme'
import { MenuIcon, MoonIcon, SearchIcon, SunIcon, CloseIcon } from './Icons'
import { ScrollProgress } from './ScrollProgress'
import { ThemeMenu } from './ThemeMenu'

const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent)

export function SiteNav() {
  const { resolved, toggleTheme } = useTheme()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const [menuOpen, setMenuOpen] = useState(false)
  const active = findPageByPath(pathname)?.id ?? null

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const close = () => setMenuOpen(false)
    window.addEventListener('scroll', close, { passive: true, once: true })
    return () => window.removeEventListener('scroll', close)
  }, [menuOpen])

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

          <nav className="ml-4 hidden items-center gap-0.5 md:flex" aria-label="页面导航">
            {PAGES.map((page) => {
              const on = active === page.id
              return (
                <Link
                  key={page.id}
                  to={page.to}
                  aria-current={on ? 'page' : undefined}
                  className={cn(
                    'relative rounded-md px-3 py-1.5 text-sm transition',
                    on ? 'text-brand' : 'text-ink-2 hover:text-ink',
                  )}
                >
                  {page.label}
                  <span
                    className={cn(
                      'absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand transition-opacity',
                      on ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </Link>
              )
            })}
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
              <span className="kbd hidden sm:inline-flex">{isMac ? '⌘' : 'Ctrl'} K</span>
            </button>

            <ThemeMenu />

            <button
              type="button"
              onClick={toggleTheme}
              className="icon-btn"
              aria-label={resolved === 'dark' ? '切换到浅色主题' : '切换到深色主题'}
              title={resolved === 'dark' ? '浅色' : '深色'}
            >
              {resolved === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="icon-btn md:hidden"
              aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <ScrollProgress />

        {menuOpen && (
          <div className="absolute inset-x-0 top-full border-b border-line bg-canvas px-5 py-3 shadow-lg md:hidden">
            <nav className="grid gap-1" aria-label="移动端导航">
              {PAGES.map((page) => {
                const on = active === page.id
                return (
                  <Link
                    key={page.id}
                    to={page.to}
                    aria-current={on ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition',
                      on ? 'bg-brand-soft text-brand' : 'text-ink-2 hover:bg-soft',
                    )}
                  >
                    <span>{page.label}</span>
                    <span className="font-mono text-[10px] text-ink-3">{page.en}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
