import { createFileRoute } from '@tanstack/react-router'
import { resumeQueryOptions } from '../api/resume'
import { PageShell } from '../components/PageShell'
import { BlurFade } from '../components/magic/blur-fade'
import { SkillsGrid } from '../components/HomeSections'
import { findPage } from '../lib/pages'

const page = findPage('skills')!

export const Route = createFileRoute('/skills')({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '专长 · 祁婧' },
      { name: 'description', content: page.blurb },
    ],
  }),
  component: SkillsPage,
})

function SkillsPage() {
  const data = Route.useLoaderData()

  return (
    <PageShell page={page}>
      <BlurFade>
        <SkillsGrid groups={data.skills} />
      </BlurFade>
    </PageShell>
  )
}
