import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { resumeQueryOptions } from '../api/resume'
import { ArrowLeftIcon, ArrowRightIcon } from '../components/Icons'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'

export const Route = createFileRoute('/work/$slug')({
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(resumeQueryOptions)
    const index = data.projects.findIndex((item) => item.slug === params.slug)

    if (index === -1) throw notFound()

    return {
      project: data.projects[index]!,
      next: data.projects[(index + 1) % data.projects.length]!,
    }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `${loaderData.project.name} · 祁婧` : '代表成果 · 祁婧',
      },
      {
        name: 'description',
        content: loaderData?.project.tagline ?? '成果详情',
      },
    ],
  }),
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
})

function ProjectPage() {
  const { project, next } = Route.useLoaderData()

  return (
    <article className="mx-auto max-w-[840px] px-5 pt-10 pb-20 sm:px-6">
      <Link
        to="/work"
        className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-ink-3 uppercase transition hover:text-brand"
      >
        <ArrowLeftIcon className="size-3.5" />
        返回成果
      </Link>

      <header className="mt-8">
        <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-ink-3 uppercase">
          <span>{project.year}</span>
          <span className="h-3 w-px bg-ink" />
          <span>{project.role}</span>
        </p>
        <h1 className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
          {project.name}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-2">
          {project.tagline}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div
        className={`work-tone work-tone-${project.tone} relative mt-8 h-40 overflow-hidden rounded-2xl border border-line sm:h-52`}
      >
        <span className="absolute top-4 left-5 font-mono text-[10px] tracking-[0.16em] uppercase">
          selected work / {project.year}
        </span>
        <span className="absolute right-6 bottom-3 text-6xl opacity-90">
          {project.glyph}
        </span>
        <span
          aria-hidden
          className="absolute top-4 right-4 size-2 border border-white/60"
        />
        <span
          aria-hidden
          className="absolute bottom-4 left-4 size-2 border border-white/60"
        />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {project.metrics.map((metric) => (
          <Card key={metric.label} className="px-4 py-3">
            <dd className="font-mono text-xl font-semibold text-brand">
              {metric.value}
            </dd>
            <dt className="mt-1 font-mono text-[10px] tracking-wider text-ink-3">
              {metric.label}
            </dt>
          </Card>
        ))}
      </dl>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="flex items-center gap-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-ink-3 uppercase">
            <span className="h-px w-5 bg-brand" aria-hidden />
            背景
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
            {project.background}
          </p>
        </section>

        <section>
          <h2 className="flex items-center gap-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-ink-3 uppercase">
            <span className="h-px w-5 bg-brand" aria-hidden />
            我做了什么
          </h2>
          <ul className="mt-3 space-y-2">
            {project.work.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-[15px] leading-relaxed text-ink-2"
              >
                <span
                  className="mt-2.5 h-px w-3 shrink-0 bg-line-strong"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="flex items-center gap-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-ink-3 uppercase">
            <span className="h-px w-5 bg-brand" aria-hidden />
            结果
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.highlights.map((highlight) => (
              <span
                key={highlight}
                className="inline-flex items-center rounded-full border border-brand/30 bg-brand-soft px-3 py-1 font-mono text-[11px] text-brand"
              >
                {highlight}
              </span>
            ))}
          </div>
        </section>

        {project.links.length > 0 && (
          <section className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <Button asChild key={link.href} variant="outline">
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <ArrowRightIcon className="size-3.5" />
                </a>
              </Button>
            ))}
          </section>
        )}
      </div>

      <nav className="mt-14 flex items-center justify-between gap-6 border-t border-line pt-6">
        <Link
          to="/work"
          className="font-mono text-[10px] tracking-[0.12em] text-ink-3 uppercase transition hover:text-brand"
        >
          ← 全部成果
        </Link>
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group flex items-center gap-3 text-right"
        >
          <span className="font-mono text-[10px] tracking-[0.12em] text-ink-3 uppercase">
            下一个成果
          </span>
          <span className="text-sm font-medium text-ink transition group-hover:text-brand">
            {next.name}
          </span>
          <ArrowRightIcon className="size-4 text-ink-3 transition group-hover:translate-x-0.5 group-hover:text-brand" />
        </Link>
      </nav>
    </article>
  )
}

function ProjectNotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-[840px] place-items-center px-6">
      <div className="text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] text-brand">404</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          这个成果还没写
        </h1>
        <p className="mt-2 text-sm text-ink-2">换一个成果看看，或者回到成果列表。</p>
        <Button asChild className="mt-6">
          <Link to="/work">回到成果</Link>
        </Button>
      </div>
    </div>
  )
}
