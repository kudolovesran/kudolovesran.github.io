import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { resumeQueryOptions } from '../api/resume'
import { Section } from '../components/Section'
import {
  AboutBody,
  ContactBody,
  EducationBody,
  ExperienceList,
  ProjectsGrid,
  SkillsGrid,
} from '../components/HomeSections'
import { ArrowLeftIcon, PrinterIcon } from '../components/Icons'
import { Button } from '../components/ui/button'

type PrintSearch = {
  auto?: boolean
}

export const Route = createFileRoute('/print')({
  validateSearch: (search: Record<string, unknown>): PrintSearch => {
    const auto =
      search.auto === '1' || search.auto === 'true' || search.auto === true
    return auto ? { auto: true } : {}
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(resumeQueryOptions),
  head: () => ({
    meta: [
      { title: '打印版简历 · 祁婧' },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: PrintPage,
})

function PrintPage() {
  const data = Route.useLoaderData()
  const { auto } = Route.useSearch()

  useEffect(() => {
    if (!auto) return
    const timer = window.setTimeout(() => window.print(), 700)
    return () => window.clearTimeout(timer)
  }, [auto])

  return (
    <div className="mx-auto max-w-[840px] px-5 pt-8 pb-16 sm:px-6">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-soft px-4 py-3">
        <div>
          <p className="text-sm font-medium">打印预览</p>
          <p className="text-[12px] text-ink-3">A4 版式，会自动隐藏导航与配色</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <Link to="/">
              <ArrowLeftIcon className="size-4" />
              返回简历
            </Link>
          </Button>
          <Button type="button" onClick={() => window.print()}>
            <PrinterIcon className="size-4" />
            打印 / 保存为 PDF
          </Button>
        </div>
      </div>

      <header className="border-b border-line pb-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              {data.profile.name}
              <span className="ml-2 align-middle text-base font-normal text-ink-3">
                / {data.profile.latin}
              </span>
            </h1>
            <p className="mt-1 text-sm text-ink-2">
              {data.profile.role} · {data.profile.location} · {data.profile.status}
            </p>
          </div>
          <p className="font-mono text-[11px] text-ink-3">
            {data.profile.phone} · {data.profile.email}
          </p>
        </div>
      </header>

      <div className="mt-8 space-y-9">
        <Section id="about" no="01" title="关于我" en="About" meta="自述">
          <AboutBody profile={data.profile} />
        </Section>

        <Section
          id="experience"
          no="02"
          title="工作经历"
          en="Experience"
          meta={`${data.experience.length} 段`}
        >
          <ExperienceList items={data.experience} />
        </Section>

        <Section
          id="work"
          no="03"
          title="代表成果"
          en="Selected Work"
          meta={`${data.projects.length} 个`}
        >
          <ProjectsGrid projects={data.projects} />
        </Section>

        <Section
          id="skills"
          no="04"
          title="专业技能"
          en="Skills"
          meta={`${data.skills.length} 组`}
        >
          <SkillsGrid groups={data.skills} />
        </Section>

        <Section id="education" no="05" title="教育背景" en="Education" meta="2019 届">
          <EducationBody education={data.education} honors={data.honors} />
        </Section>

        <Section id="contact" no="06" title="联系方式" en="Contact" meta="Open to work">
          <ContactBody profile={data.profile} />
        </Section>
      </div>
    </div>
  )
}
