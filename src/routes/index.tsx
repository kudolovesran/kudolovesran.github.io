import { createFileRoute } from '@tanstack/react-router'
import { LandingPage } from '../components/landing/LandingPage'

export const Route = createFileRoute('/')({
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
    ],
  }),
  component: LandingPage,
})
