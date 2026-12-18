import {
  HeadContent,
  createRootRouteWithContext,
  Link,
  Outlet,
  useRouterState,
} from '@tanstack/react-router'
import { useEffect } from 'react'
import { resumeQueryOptions } from '../api/resume'
import { CommandPalette } from '../components/CommandPalette'
import { SiteNav } from '../components/SiteNav'
import { ClickSpark } from '../components/bits/click-spark'
import { Button } from '../components/ui/button'
import { initTheme } from '../lib/theme'
import type { RouterContext } from '../router'

export const Route = createRootRouteWithContext<RouterContext>()({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '祁婧 · AI 工作流维护' },
      {
        name: 'description',
        content:
          '祁婧，商务英语本科。一年半外贸与差旅业务经验，熟悉询盘、报价、跟单与售后流程，正在转向 AI 工作流维护。',
      },
      { property: 'og:title', content: '祁婧 · AI 工作流维护' },
      {
        property: 'og:description',
        content: '把重复的环节，做成可复用的流程。',
      },
      { property: 'og:type', content: 'profile' },
    ],
  }),
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  useEffect(() => initTheme(), [])

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <HeadContent />
      <ScrollToTop />
      <SiteNav />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <SiteFooter />
      <CommandPalette />
      <ClickSpark />
    </div>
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
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1152px] flex-col gap-2 px-5 py-8 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © 2026 祁婧 · 在线简历，支持打印或导出 A4 PDF
        </p>
        <p className="no-print font-mono text-[10px] tracking-wide">
          ⌘K 探索 · Ctrl/⌘ + P 导出 PDF
        </p>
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
