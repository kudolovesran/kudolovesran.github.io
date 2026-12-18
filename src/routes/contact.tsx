import { createFileRoute } from '@tanstack/react-router'
import { resumeQueryOptions } from '../api/resume'
import { PageShell } from '../components/PageShell'
import { BlurFade } from '../components/magic/blur-fade'
import { ContactBody } from '../components/HomeSections'
import { findPage } from '../lib/pages'

const page = findPage('contact')!

export const Route = createFileRoute('/contact')({
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '联系 · 祁婧' },
      { name: 'description', content: page.blurb },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
  const data = Route.useLoaderData()

  return (
    <PageShell page={page}>
      <BlurFade>
        <ContactBody profile={data.profile} />
      </BlurFade>
    </PageShell>
  )
}
