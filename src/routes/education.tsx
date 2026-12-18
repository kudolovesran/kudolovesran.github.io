import { createFileRoute } from '@tanstack/react-router'
import { resumeQueryOptions } from '../api/resume'
import { PageShell } from '../components/PageShell'
import { EducationBody } from '../components/HomeSections'
import { findPage } from '../lib/pages'

const page = findPage('education')!

export const Route = createFileRoute('/education')({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '教育 · 祁婧' },
      { name: 'description', content: page.blurb },
    ],
  }),
  component: EducationPage,
})

function EducationPage() {
  const data = Route.useLoaderData()

  return (
    <PageShell page={page}>
      <EducationBody education={data.education} honors={data.honors} animated />
    </PageShell>
  )
}
