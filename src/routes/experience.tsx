import { createFileRoute } from '@tanstack/react-router'
import { resumeQueryOptions } from '../api/resume'
import { PageShell } from '../components/PageShell'
import { BlurFade } from '../components/magic/blur-fade'
import { ExperienceList } from '../components/HomeSections'
import { findPage } from '../lib/pages'

const page = findPage('experience')!

export const Route = createFileRoute('/experience')({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '经历 · 祁婧' },
      { name: 'description', content: page.blurb },
    ],
  }),
  component: ExperiencePage,
})

function ExperiencePage() {
  const data = Route.useLoaderData()

  return (
    <PageShell page={page}>
      <BlurFade>
        <ExperienceList items={data.experience} />
      </BlurFade>
    </PageShell>
  )
}
