import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { resumeQueryOptions } from '../api/resume'
import { Hero } from '../components/Hero'
import { Highlights } from '../components/Highlights'
import { PageIndex } from '../components/PageIndex'
import { WorkflowShowcase } from '../components/WorkflowShowcase'
import { PAGES } from '../lib/pages'

export const Route = createFileRoute('/')({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  component: HomePage,
})

function HomePage() {
  const data = Route.useLoaderData()
  const navigate = useNavigate()

  // 兼容旧链接：/#experience → /experience
  useEffect(() => {
    const id = window.location.hash.replace('#', '')
    const target = PAGES.find((page) => page.id === id)
    if (target) void navigate({ to: target.to, replace: true })
  }, [navigate])

  return (
    <>
      <Hero profile={data.profile} />

      <div className="mx-auto max-w-[1152px] px-5 pt-10 sm:px-6">
        <div className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-ink-3 uppercase">
          <span>工作方式</span>
          <span className="h-px flex-1 bg-line" />
          <span>Workflow</span>
        </div>
        <WorkflowShowcase />
      </div>

      <Highlights items={data.highlights} />

      <div className="mx-auto max-w-[1152px] px-5 pb-20 sm:px-6">
        <div className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-ink-3 uppercase">
          <span>继续浏览</span>
          <span className="h-px flex-1 bg-line" />
          <span>Sections</span>
        </div>
        <PageIndex />
      </div>
    </>
  )
}
