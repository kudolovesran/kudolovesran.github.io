import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Education, Experience, Profile, SkillGroup } from '../data/resume'
import { ProjectCard } from './ProjectCard'
import type { Project } from '../data/resume'
import { cn } from '../lib/cn'
import { BlurFade } from './magic/blur-fade'
import {
  CheckIcon,
  CopyIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons'
import { PhoneReveal } from './PhoneReveal'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { ShineButton } from './ui/shine-button'
import {
  GlassRefraction,
  useStageSnapshot,
} from './glass-lab/GlassRefraction'

export function AboutBody({ profile }: { profile: Profile }) {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="space-y-3 text-[15px] leading-relaxed text-ink-2">
          {profile.summary.map((paragraph) => (
            <p key={paragraph.slice(0, 12)}>{paragraph}</p>
          ))}
        </div>

        <Card asChild className="divide-y divide-line overflow-hidden self-start text-sm">
          <dl>
            {profile.facts.map((fact) => (
              <div key={fact.label} className="flex gap-3 px-4 py-3">
                <dt className="w-12 shrink-0 font-mono text-[11px] text-ink-3">
                  {fact.label}
                </dt>
                <dd className="text-ink-2">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {profile.traits.map((trait, index) => (
          <div
            key={trait.title}
            className="trait-card glass-panel relative overflow-hidden rounded-2xl p-6"
          >
            <p className="trait-label font-mono text-[10px] tracking-[0.18em] text-[#ff8a5c] uppercase">
              0{index + 1} / {trait.title}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
              {trait.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

const EXPERIENCE_COVERS = [
  'from-[#f97316] via-[#ec4899] to-[#8b5cf6]',
  'from-[#ec4899] via-[#8b5cf6] to-[#4f46e5]',
  'from-[#8b5cf6] via-[#4f46e5] to-[#0ea5e9]',
  'from-[#4f46e5] via-[#0ea5e9] to-[#06b6d4]',
]

/** 画框的色散：整页按「橙 → 粉 → 紫 → 蓝 → 青」递进，和首屏标题同一条光谱 */
const EXPERIENCE_FRAME_TINTS = [
  ['#f97316', '#ec4899', '#8b5cf6'],
  ['#ec4899', '#8b5cf6', '#4f46e5'],
  ['#8b5cf6', '#4f46e5', '#0ea5e9'],
  ['#4f46e5', '#0ea5e9', '#06b6d4'],
]

export function ExperienceList({ items }: { items: Experience[] }) {
  const listRef = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)
  const [reached, setReached] = useState(-1)
  const [glassPreload, setGlassPreload] = useState(false)
  const [glassHovered, setGlassHovered] = useState<number | null>(null)
  const [glassRevision, setGlassRevision] = useState(0)

  // 页面空闲后截一张视口纹理；四张卡共享，悬停哪张画哪张
  const { snapshot: glassSnapshot } = useStageSnapshot(
    undefined,
    glassPreload || glassHovered !== null,
    glassRevision,
    'viewport',
  )

  useEffect(() => {
    const timer = window.setTimeout(() => setGlassPreload(true), 2400)
    return () => window.clearTimeout(timer)
  }, [])

  const handleGlassEnter = (index: number) => {
    setGlassHovered(index)
    if (glassSnapshot && glassSnapshot.scrollY !== window.scrollY) {
      setGlassRevision((value) => value + 1)
    }
  }

  // 时间轴跟着滚动生长：经过的节点依次点亮
  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setProgress(1)
      setReached(items.length - 1)
      return
    }

    let frame = 0

    const update = () => {
      frame = 0
      const rect = list.getBoundingClientRect()
      const anchor = window.innerHeight * 0.55
      const next = Math.min(
        1,
        Math.max(0, (anchor - rect.top) / Math.max(rect.height, 1)),
      )
      setProgress(next)

      let current = -1
      list.querySelectorAll<HTMLElement>('[data-timeline-dot]').forEach((dot, index) => {
        const dotRect = dot.getBoundingClientRect()
        const center = dotRect.top - rect.top + dotRect.height / 2
        if (center <= next * rect.height) current = index
      })
      setReached(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [items.length])

  return (
    <ol ref={listRef} className="relative">
      <span aria-hidden className="timeline-rail" />
      <span
        aria-hidden
        className="timeline-grow"
        style={{ transform: `scaleY(${progress})` }}
      />

      {items.map((item, index) => {
        const on = index <= reached

        return (
          <li key={item.company} className="relative pb-10 pl-14 last:pb-0 sm:pl-16">
            <span
              aria-hidden
              className="experience-glow absolute top-1.5 left-1.5 size-12 -translate-x-3 -translate-y-3 rounded-full opacity-60 blur-lg"
            />

            <span
              data-timeline-dot
              className={cn(
                'experience-node absolute top-0 left-0 z-10 grid size-9 place-items-center rounded-full transition-opacity duration-500',
                on ? 'opacity-100' : 'opacity-40',
              )}
            >
              <span aria-hidden className="experience-bubble">
                <span className="experience-bubble-plus" />
              </span>
            </span>

            <article
              className="exp-card relative"
              data-glass-ignore=""
              onPointerEnter={() => handleGlassEnter(index)}
              onPointerLeave={() => setGlassHovered(null)}
              style={
                {
                  '--frame-a': EXPERIENCE_FRAME_TINTS[index % 4][0],
                  '--frame-b': EXPERIENCE_FRAME_TINTS[index % 4][1],
                  '--frame-c': EXPERIENCE_FRAME_TINTS[index % 4][2],
                } as CSSProperties
              }
            >
              <div className="liquid-frame">
                <div className="liquid-frame-inner">
                  <GlassRefraction
                    snapshot={glassSnapshot}
                    viewport
                    radius={18}
                    blur={7}
                    edgeStrength={20}
                    rimStrength={8}
                    darken={0.42}
                    enabled={glassHovered === index}
                    className="absolute inset-0 z-0"
                  />
                  <div
                    className={cn(
                      'exp-cover relative z-10 flex h-32 flex-col justify-between overflow-hidden rounded-[15px] bg-gradient-to-br p-5 sm:h-36 sm:p-6',
                      EXPERIENCE_COVERS[index % EXPERIENCE_COVERS.length],
                    )}
                  >
                    <span aria-hidden className="exp-cover-grid absolute inset-0" />
                    <span
                      aria-hidden
                      className="exp-cover-index pointer-events-none absolute -right-2 -bottom-8 font-display text-[7rem] leading-none text-white/15"
                    >
                      {String(items.length - index).padStart(2, '0')}
                    </span>

                    <p className="relative w-fit rounded-full bg-black/20 px-2.5 py-1 font-mono text-[9px] tracking-[0.22em] text-white/85 backdrop-blur-sm">
                      No.{items.length - index}
                    </p>

                    <p className="exp-cover-role relative max-w-[85%] font-display text-[clamp(1.6rem,3vw,2.1rem)] leading-none text-white">
                      {item.role}
                    </p>
                  </div>

                  <div className="relative z-10 px-3 pt-4 pb-3 sm:px-4">
                    <h3 className="experience-title bg-clip-text text-[clamp(1.3rem,2.2vw,1.7rem)] leading-tight font-semibold tracking-[-0.02em] text-transparent">
                      {item.company}
                    </h3>

                    <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-ink-2">
                      <span className="font-mono text-[11px] text-ink-3">{item.period}</span>
                      <span className="h-3 w-px bg-line-strong" />
                      <span className="font-mono text-[11px] text-ink-3">{item.location}</span>
                    </p>

                    <ul className="mt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 py-2.5 text-[13.5px] leading-relaxed text-ink-2"
                        >
                          <span
                            className="experience-dash mt-2 h-px w-3 shrink-0"
                            aria-hidden
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.keywords.map((keyword) => (
                        <Badge key={keyword} variant="chip" className="exp-keyword">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </li>
        )
      })}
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
        <Card
          key={group.title}
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect()
            event.currentTarget.style.setProperty(
              '--spot-x',
              `${event.clientX - rect.left}px`,
            )
            event.currentTarget.style.setProperty(
              '--spot-y',
              `${event.clientY - rect.top}px`,
            )
          }}
          className="group/skill skill-card relative overflow-hidden p-5"
        >
          <span aria-hidden className="skill-spotlight" />
          <div className="relative z-10 flex items-baseline justify-between gap-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <span className="size-1.5 rounded-full bg-brand/60 transition-transform duration-300 group-hover/skill:scale-150" />
              {group.title}
            </h3>
            <span className="font-mono text-[10px] tracking-[0.14em] text-ink-3 uppercase">
              {group.en}
            </span>
          </div>
          <div className="relative z-10 mt-3.5 flex flex-wrap gap-1.5">
            {group.items.map((item, index) => (
              <Badge
                key={item}
                variant="chip"
                className="skill-chip"
                style={{ '--i': index } as CSSProperties}
              >
                {item}
              </Badge>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}

export function EducationBody({
  education,
  honors,
  animated = false,
}: {
  education: Education[]
  honors: string[]
  animated?: boolean
}) {
  return (
    <div className="space-y-3">
      {education.map((item, index) => {
        const card = (
          <Card
            key={item.school}
            className="edu-card glass-panel relative overflow-hidden p-5"
          >
            <span aria-hidden className="edu-sheen" />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="edu-school flex items-center gap-2 font-semibold tracking-tight">
                <span className="edu-dot size-1.5 rounded-full bg-brand" aria-hidden />
                {item.school}
              </h3>
              <span className="text-sm text-ink-2">{item.degree}</span>
              <span className="ml-auto font-mono text-[11px] text-ink-3">
                {item.period}
              </span>
            </div>
            <p className="mt-2 text-[13.5px] text-ink-2">{item.detail}</p>

            {item.tags && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag, tagIndex) => (
                  <Badge
                    key={tag}
                    variant="chip"
                    className="edu-tag"
                    style={{ '--i': tagIndex } as CSSProperties}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </Card>
        )

        return animated ? (
          <BlurFade key={item.school} delay={index * 0.06}>
            {card}
          </BlurFade>
        ) : (
          card
        )
      })}

      <ul className="grid gap-1.5 pl-1">
        {honors.map((honor, index) => {
          const row = (
            <span className="edu-honor flex items-start gap-2.5 text-[13.5px] text-ink-2">
              <span
                className="edu-dash mt-2.5 h-px w-3 shrink-0 bg-line-strong"
                aria-hidden
              />
              {honor}
            </span>
          )

          return (
            <li key={honor}>
              {animated ? (
                <BlurFade delay={0.16 + index * 0.06}>{row}</BlurFade>
              ) : (
                row
              )}
            </li>
          )
        })}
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
    <Card className="relative overflow-hidden rounded-2xl p-6 sm:p-8">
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
          <ShineButton asChild>
            <a href={`mailto:${profile.email}`} style={{ fontSize: '13px' }}>
              <MailIcon className="size-4" />
              {profile.email}
            </a>
          </ShineButton>
          <Button type="button" variant="outline" onClick={copyEmail}>
            {copied ? (
              <CheckIcon className="size-4 text-brand" />
            ) : (
              <CopyIcon className="size-4" />
            )}
            {copied ? '已复制' : '复制邮箱'}
          </Button>
          {profile.website && (
            <Button asChild variant="outline">
              <a href={profile.website} target="_blank" rel="noreferrer">
                <GlobeIcon className="size-4" />
                {profile.websiteLabel}
              </a>
            </Button>
          )}
        </div>

        <dl className="mt-7 grid gap-2 border-t border-line pt-4 font-mono text-[11px] text-ink-3 sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <dt className="text-ink-3">
              <PhoneIcon className="size-3.5" />
              <span className="sr-only">电话</span>
            </dt>
            <dd className="text-[12px] text-ink-2">
              <PhoneReveal phone={profile.phone} />
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="text-ink-3">
              <MapPinIcon className="size-3.5" />
              <span className="sr-only">坐标</span>
            </dt>
            <dd className="text-[12px] text-ink-2">{profile.location}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="text-ink-3">
              <span className="grid size-3.5 place-items-center">
                <span className="size-1.5 rounded-full bg-[#22d3ee] shadow-[0_0_0_3px_rgba(34,211,238,0.16)]" />
              </span>
              <span className="sr-only">状态</span>
            </dt>
            <dd className="text-[12px] text-ink-2">{profile.status}</dd>
          </div>
        </dl>
      </div>
    </Card>
  )
}
