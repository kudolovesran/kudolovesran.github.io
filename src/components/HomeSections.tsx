import { useState } from 'react'
import type { Education, Experience, Profile, SkillGroup } from '../data/resume'
import { ProjectCard } from './ProjectCard'
import type { Project } from '../data/resume'
import { CheckIcon, CopyIcon, GlobeIcon, MailIcon } from './Icons'
import { PhoneReveal } from './PhoneReveal'

export function AboutBody({ profile }: { profile: Profile }) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="space-y-3 text-[15px] leading-relaxed text-ink-2">
        {profile.summary.map((paragraph) => (
          <p key={paragraph.slice(0, 12)}>{paragraph}</p>
        ))}
      </div>

      <dl className="card divide-y divide-line overflow-hidden text-sm">
        {profile.facts.map((fact) => (
          <div key={fact.label} className="flex gap-3 px-4 py-3">
            <dt className="w-12 shrink-0 font-mono text-[11px] text-ink-3">
              {fact.label}
            </dt>
            <dd className="text-ink-2">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ol className="space-y-6">
      {items.map((item, index) => (
        <li key={item.company} className="relative pl-8 sm:pl-9">
          {index < items.length - 1 && (
            <span
              className="absolute top-4 bottom-0 left-[6px] w-px bg-line"
              aria-hidden
            />
          )}
          <span
            className="absolute top-[10px] left-[2px] size-[9px] rounded-full border-2 border-brand bg-canvas"
            aria-hidden
          />

          <div className="card card-hover p-5">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="grid size-7 place-items-center rounded-md border border-line bg-soft font-mono text-[11px] text-ink-2">
                {item.monogram}
              </span>
              <h3 className="font-semibold tracking-tight">{item.company}</h3>
              <span className="text-sm text-ink-2">· {item.role}</span>
              <span className="ml-auto font-mono text-[11px] text-ink-3">
                {item.period}
              </span>
            </div>

            <p className="mt-2 font-mono text-[11px] text-ink-3">{item.location}</p>

            <ul className="mt-3 space-y-1.5">
              {item.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-2"
                >
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-brand/70" aria-hidden />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.keywords.map((keyword) => (
                <span key={keyword} className="chip">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}

export function SkillsGrid({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.title} className="card p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-semibold">{group.title}</h3>
            <span className="font-mono text-[10px] tracking-[0.14em] text-ink-3 uppercase">
              {group.en}
            </span>
          </div>
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function EducationBody({
  education,
  honors,
}: {
  education: Education[]
  honors: string[]
}) {
  return (
    <div className="space-y-3">
      {education.map((item) => (
        <div key={item.school} className="card p-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-semibold tracking-tight">{item.school}</h3>
            <span className="text-sm text-ink-2">{item.degree}</span>
            <span className="ml-auto font-mono text-[11px] text-ink-3">
              {item.period}
            </span>
          </div>
          <p className="mt-2 text-[13.5px] text-ink-2">{item.detail}</p>
        </div>
      ))}

      <ul className="grid gap-1.5 pl-1">
        {honors.map((honor) => (
          <li
            key={honor}
            className="flex items-start gap-2.5 text-[13.5px] text-ink-2"
          >
            <span className="mt-2.5 h-px w-3 shrink-0 bg-line-strong" aria-hidden />
            {honor}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ContactBody({ profile }: { profile: Profile }) {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="aurora opacity-80" aria-hidden />

      <div className="relative">
        <p className="font-mono text-[10px] tracking-[0.2em] text-ink-3 uppercase">
          Say hello
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">
          想聊聊？我通常 24 小时内回复。
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-2">
          无论是岗位机会、项目合作，还是想聊聊最近看到的品牌案例，都欢迎直接写信。
        </p>

        <div className="no-print mt-5 flex flex-wrap items-center gap-2">
          <a href={`mailto:${profile.email}`} className="btn btn-brand">
            <MailIcon className="size-4" />
            {profile.email}
          </a>
          <button type="button" onClick={copyEmail} className="btn btn-ghost">
            {copied ? (
              <CheckIcon className="size-4 text-brand" />
            ) : (
              <CopyIcon className="size-4" />
            )}
            {copied ? '已复制' : '复制邮箱'}
          </button>
          {profile.website && (
            <a
              href={profile.website}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <GlobeIcon className="size-4" />
              {profile.websiteLabel}
            </a>
          )}
        </div>

        <dl className="mt-7 grid gap-2 border-t border-line pt-4 font-mono text-[11px] text-ink-3 sm:grid-cols-3">
          <div>
            <dt className="inline text-ink-3">[电话] </dt>
            <dd className="inline text-ink-2">
              <PhoneReveal phone={profile.phone} />
            </dd>
          </div>
          <div>
            <dt className="inline text-ink-3">[坐标] </dt>
            <dd className="inline text-ink-2">{profile.location}</dd>
          </div>
          <div>
            <dt className="inline text-ink-3">[状态] </dt>
            <dd className="inline text-ink-2">{profile.status}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
