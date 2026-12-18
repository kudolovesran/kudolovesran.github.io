import { createFileRoute } from '@tanstack/react-router'
import { resumeQueryOptions } from '../api/resume'
import { AboutBody } from '../components/HomeSections'
import { PageShell } from '../components/PageShell'
import { BlurFade } from '../components/magic/blur-fade'
import { findPage } from '../lib/pages'

const page = findPage('about')!

export const Route = createFileRoute('/about')({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '关于 · 祁婧' },
      { name: 'description', content: page.blurb },
    ],
  }),
  component: AboutPage,
})

function AboutPage() {
  const data = Route.useLoaderData()

  return (
    <PageShell page={page}>
      <BlurFade>
        <AboutBody profile={data.profile} />
      </BlurFade>
    </PageShell>
  )
}
