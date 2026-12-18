import { createFileRoute } from '@tanstack/react-router'
import { resumeQueryOptions } from '../api/resume'
import { PageShell } from '../components/PageShell'
import { BlurFade } from '../components/magic/blur-fade'
import { ProjectsGrid } from '../components/HomeSections'
import { findPage } from '../lib/pages'

const page = findPage('work')!

export const Route = createFileRoute('/work/')({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '成果 · 祁婧' },
      { name: 'description', content: page.blurb },
    ],
  }),
  component: WorkPage,
})

function WorkPage() {
  const data = Route.useLoaderData()

  return (
    <PageShell page={page}>
      <BlurFade>
        <ProjectsGrid projects={data.projects} />
      </BlurFade>
    </PageShell>
  )
}
