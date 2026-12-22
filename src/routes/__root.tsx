import {
  HeadContent,
  createRootRouteWithContext,
  Link,
  Outlet,
  useRouterState,
} from '@tanstack/react-router'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { resumeQueryOptions } from '../api/resume'
import { CommandPalette } from '../components/CommandPalette'
import { CursorGrid } from '../components/CursorGrid'
import { SiteNav } from '../components/SiteNav'
import { Button } from '../components/ui/button'
import { initTheme } from '../lib/theme'
import type { RouterContext } from '../router'

export const Route = createRootRouteWithContext<RouterContext>()({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '祁婧 · 工作流维护' },
      {
        name: 'description',
        content:
          '祁婧，商务英语本科，一年半差旅与外贸一线经验。意向岗位：工作流维护。',
      },
      { property: 'og:title', content: '祁婧 · 工作流维护' },
      {
        property: 'og:description',
        content: '把重复的事，做成稳定的流程。',
      },
      { property: 'og:type', content: 'profile' },
    ],
  }),
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  useEffect(() => initTheme(), [])

  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const isLanding = pathname === '/'

  return (
    <div className="relative flex min-h-dvh flex-col">
      <HeadContent />
      <div aria-hidden className="global-grid">
        <CursorGrid
          cellSize={60}
          color="#9a9aa5"
          gridColor="#9a9aa5"
          highlight="area"
          gridStyle="lines"
          radius={120}
          holdTime={300}
          fadeDuration={700}
          fillOpacity={0.03}
          gridOpacity={0.05}
          maxOpacity={0.38}
          spotlight={0.35}
          clickPulse
        />
      </div>
      {!isLanding && <div aria-hidden className="site-backdrop" />}
      <ScrollToTop />
      <SiteNav />
      <main className="flex-1 pt-16">
        <PageFade>
          <Outlet />
        </PageFade>
      </main>
      <SiteFooter />
      <CommandPalette />
    </div>
  )
}

function PageFade({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const reduce = useReducedMotion()

  return (
    <motion.div
      key={pathname}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function ScrollToTop() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-[9px] tracking-[0.14em] text-white/35 uppercase sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© 2026 祁婧 · 工作流维护</p>
        <p className="no-print">Built with React · Motion · shadcn/ui</p>
      </div>
    </footer>
  )
}

function NotFound() {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-[1152px] place-items-center px-6">
      <div className="text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] text-brand">404</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">这一页不存在</h1>
        <p className="mt-2 text-sm text-ink-2">
          可能是链接写错了，或者这块内容还没写。
        </p>
        <Button asChild className="mt-6">
          <Link to="/">回到简历</Link>
        </Button>
      </div>
    </div>
  )
}
