import { Link } from '@tanstack/react-router'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { landing } from '../../data/landing'
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from '../Icons'
import { PhoneReveal } from '../PhoneReveal'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

const PRIMARY_BUTTON =
  'h-11 rounded-full border-white bg-white px-6 font-sans text-sm font-medium tracking-normal text-black hover:bg-white/90 hover:text-black'
const GHOST_BUTTON =
  'h-11 rounded-full border-white/20 bg-transparent px-6 font-sans text-sm font-medium tracking-normal text-white hover:border-white/60 hover:bg-white/5 hover:text-white'
const DARK_CARD = 'rounded-2xl border-white/10 bg-white/[0.04]'

const NAV = [
  { to: '/about', label: '关于' },
  { to: '/experience', label: '经历' },
  { to: '/skills', label: '能力' },
  { to: '/education', label: '教育' },
  { to: '/contact', label: '联系' },
] as const

function scrollTo(id: string) {
  const element = document.getElementById(id)
  if (!element) return
  element.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
    block: 'start',
  })
}

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionLabel({ no, label }: { no: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
      <span className="text-[#ff8a5c]">{no}</span>
      <span className="h-px w-10 bg-white/20" />
      {label}
    </div>
  )
}

function WorkflowPanel() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden
        className="absolute -inset-12 rounded-full bg-[#ff6b2c]/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -inset-8 rounded-full bg-[#8b5cf6]/20 blur-3xl"
      />

      <motion.div
        className="workflow-card relative"
        initial={reduce ? false : { opacity: 0, y: 32, rotateX: 6 }}
        animate={reduce ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <div className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-[#ff8a5c]" />
          </div>
          <span className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase">
            Workflow / Live
          </span>
          <span className="font-mono text-[9px] text-white/30">2026</span>
        </div>

        <div className="space-y-4 px-5 py-6">
          {landing.workflow.map((row, index) => (
            <div key={row.label} className="grid grid-cols-[1.4rem_1fr_3rem] items-center gap-3">
              <span className="font-mono text-[9px] text-white/30">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[13px] text-white/85">{row.label}</p>
                  <span className="font-mono text-[8px] tracking-[0.14em] text-white/30 uppercase">
                    {row.sub}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-[#ff6b2c] via-[#a78bfa] to-[#22d3ee] shadow-[0_0_14px_rgba(255,107,44,0.35)]"
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={reduce ? undefined : { scaleX: row.value / 100 }}
                    transition={{
                      duration: 1.1,
                      delay: 0.45 + index * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={reduce ? { transform: `scaleX(${row.value / 100})` } : undefined}
                  />
                </div>
              </div>
              <span className="text-right font-mono text-[9px] text-white/40">
                {row.value}%
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[8px] tracking-[0.16em] text-white/35 uppercase">
          <span className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full bg-[#22d3ee]" />
            last sync / just now
          </span>
          <span>4 nodes</span>
        </div>
      </motion.div>

      <motion.span
        className="landing-float -left-6 top-16 hidden sm:block"
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        SOP
      </motion.span>
      <motion.span
        className="landing-float -right-5 top-1/2 hidden sm:block"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        Eterm
      </motion.span>
      <motion.span
        className="landing-float -bottom-4 left-10 hidden sm:block"
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        Excel
      </motion.span>
    </div>
  )
}

function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 py-4">
      <div className="landing-marquee flex w-max gap-10">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-10"
            aria-hidden={copy === 1}
          >
            {landing.marquee.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-10 font-mono text-[11px] tracking-[0.14em] text-white/45 uppercase"
              >
                {item}
                <span className="size-1 rounded-full bg-[#ff8a5c]/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function LandingPage() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  })
  const reduce = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div id="top" className="landing">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08080b]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-10 px-5 sm:px-6">
          <button
            type="button"
            onClick={() => scrollTo('top')}
            className="flex items-center gap-3 text-left"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-[#ff6b2c] to-[#a78bfa] text-sm font-semibold text-black">
              祁
            </span>
            <span className="font-mono text-[11px] tracking-[0.2em] text-white/60 uppercase">
              Qi Jing / 2026
            </span>
          </button>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group relative font-mono text-[12px] tracking-[0.14em] text-white/50 uppercase transition hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-white/60 transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={menuOpen}
              className="grid size-9 place-items-center rounded-full border border-white/20 text-white/70 transition hover:border-white/50 hover:text-white md:hidden"
            >
              <span className="flex flex-col gap-1">
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-4 bg-current" />
              </span>
            </button>
            <Button asChild className={GHOST_BUTTON + ' hidden h-9 px-4 sm:flex'}>
              <Link to="/print" search={{ auto: true }}>
                下载 PDF
              </Link>
            </Button>
            <Button asChild className={PRIMARY_BUTTON + ' h-9 px-4'}>
              <a href={`mailto:${landing.email}`}>联系我</a>
            </Button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#08080b] md:hidden">
            <nav className="mx-auto grid max-w-6xl gap-1 px-5 py-3">
              {NAV.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-white/60 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                  <span className="font-mono text-[9px] text-white/25">
                    0{index + 1}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        )}

        <motion.div
          className="h-px origin-left bg-gradient-to-r from-[#ff6b2c] via-[#a78bfa] to-[#22d3ee]"
          style={{ scaleX: progress }}
        />
      </header>

      <main>
        <section className="landing-hero relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-44">
          <div aria-hidden className="landing-grid absolute inset-0" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={reduce ? false : 'hidden'}
              animate={reduce ? undefined : 'show'}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
              }}
            >
              {[
                <p
                  key="eyebrow"
                  className="flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-white/45 uppercase"
                >
                  <span className="landing-title-icon" aria-hidden>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.4}
                      strokeLinecap="round"
                    >
                      <path pathLength={1} d="M3 7h9M3 12h18M3 17h5" />
                      <circle pathLength={1} cx="18" cy="7" r="2" />
                      <circle pathLength={1} cx="14" cy="17" r="2" />
                    </svg>
                  </span>
                  Workflow Maintenance / Xiamen
                </p>,
                <h1
                  key="title"
                  className="mt-6 text-[clamp(2.1rem,5vw,4.1rem)] leading-[1.0] font-semibold tracking-[-0.045em] text-white"
                >
                  <span className="block whitespace-nowrap">把重复的事，</span>
                  <span className="landing-gradient-text block whitespace-nowrap">
                    做成稳定的流程。
                  </span>
                </h1>,
                <p key="name" className="mt-6 text-lg text-white/70">
                  <span className="mr-3 font-semibold text-white">
                    {landing.name}
                  </span>
                  <span className="mr-3 text-white/65">{landing.role}</span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-white/40 uppercase">
                    {landing.latin} · {landing.age} · {landing.location}
                  </span>
                </p>,
                <p
                  key="intro"
                  className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/55"
                >
                  {landing.intro}
                </p>,
                <div key="cta" className="mt-8 flex flex-wrap gap-3">
                  <Button asChild className={PRIMARY_BUTTON}>
                    <Link to="/experience">
                      查看经历
                      <ArrowRightIcon className="size-4" />
                    </Link>
                  </Button>
                  <Button asChild className={GHOST_BUTTON}>
                    <Link to="/print" search={{ auto: true }}>
                      下载 PDF
                    </Link>
                  </Button>
                  <Button asChild className={GHOST_BUTTON}>
                    <a href={`mailto:${landing.email}`}>写邮件</a>
                  </Button>
                </div>,
                <div
                  key="stats"
                  className="mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4"
                >
                  {landing.stats.map((stat) => (
                    <div key={stat.label} className="bg-[#0b0b10] px-4 py-4">
                      <p className="font-mono text-xl font-semibold text-white">
                        {stat.value}
                        <span className="text-[11px] text-white/40">
                          {stat.suffix}
                        </span>
                      </p>
                      <p className="mt-1 font-mono text-[8px] tracking-[0.14em] text-white/35 uppercase">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>,
              ].map((child, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {child}
                </motion.div>
              ))}
            </motion.div>

            <WorkflowPanel />
          </div>

          <div className="relative mt-20">
            <Marquee />
          </div>
        </section>

        <section
          id="about"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <Reveal>
            <SectionLabel no="01" label="关于" />
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <h2 className="max-w-2xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">
                稳住细节，
                <span className="text-white/35">也接得住变化。</span>
              </h2>
              <p className="max-w-xs text-[13px] leading-relaxed text-white/45">
                自我评价 / 原文摘录
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {landing.about.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <Card className={DARK_CARD + ' h-full p-6'}>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#ff8a5c] uppercase">
                    0{index + 1} / {item.title}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                    {item.text}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
              {landing.facts.map((fact) => (
                <div key={fact.label} className="bg-[#0b0b10] px-5 py-5">
                  <p className="font-mono text-[9px] tracking-[0.16em] text-white/35 uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-sm text-white/80">{fact.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section
          id="experience"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <div className="grid gap-12 lg:grid-cols-[0.38fr_1fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <SectionLabel no="02" label="经历" />
                <h2 className="mt-6 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">
                  四段经历，
                  <br />
                  <span className="text-white/35">一条链路。</span>
                </h2>
                <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-white/45">
                  从差旅方案、外贸询盘到销售支持，走的都是同一条「接需求 — 拆节点 — 跟到底」的路。
                </p>
              </Reveal>
            </div>

            <div className="space-y-4">
              {landing.experience.map((item, index) => (
                <Reveal key={item.company} delay={index * 0.05}>
                  <Card className={DARK_CARD + ' group p-6 transition-colors duration-300 hover:border-white/25'}>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                      <span className="font-mono text-[10px] text-[#ff8a5c]">
                        0{index + 1}
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-white">
                        {item.company}
                      </h3>
                      <span className="ml-auto font-mono text-[10px] tracking-[0.1em] text-white/35">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-[13px] text-white/55">
                      <span>{item.role}</span>
                      <span className="size-1 rounded-full bg-white/25" />
                      <span className="font-mono text-[10px] text-white/35">
                        {item.location}
                      </span>
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-[13.5px] leading-relaxed text-white/60"
                        >
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-gradient-to-r from-[#ff6b2c] to-[#a78bfa]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <Reveal>
            <SectionLabel no="03" label="能力" />
            <h2 className="mt-6 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">
              语言、工具，
              <span className="text-white/35">和做事的方式。</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {landing.skills.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.06}>
                <Card className={DARK_CARD + ' h-full p-6'}>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[9px] tracking-[0.16em] text-white/30 uppercase">
                      {group.en}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge
                        key={item}
                        variant="outline"
                        className="rounded-full border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] whitespace-normal text-white/65"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="education"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <Reveal>
            <SectionLabel no="04" label="教育" />
            <h2 className="mt-6 max-w-2xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">
              商务英语，
              <span className="text-white/35">跨文化的底子。</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <Card className={DARK_CARD + ' h-full p-7'}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl font-semibold text-white">
                    {landing.education.school}
                  </h3>
                  <span className="text-sm text-white/60">
                    {landing.education.degree}
                  </span>
                  <span className="ml-auto font-mono text-[10px] text-white/35">
                    {landing.education.period}
                  </span>
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-white/55">
                  {landing.education.courses}
                </p>
              </Card>
            </Reveal>

            <Reveal delay={0.08}>
              <Card className={DARK_CARD + ' h-full p-7'}>
                <p className="font-mono text-[9px] tracking-[0.18em] text-white/35 uppercase">
                  Certificates
                </p>
                <ul className="mt-4 space-y-3">
                  {landing.certificates.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[13px] leading-relaxed text-white/65"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-[#ff8a5c]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </section>

        <section
          id="contact"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pt-24 pb-16 sm:px-6 lg:pt-32"
        >
          <Reveal>
            <div className="landing-contact relative overflow-hidden rounded-3xl border border-white/10 px-7 py-14 sm:px-14">
              <div aria-hidden className="landing-contact-glow absolute inset-0" />
              <div
                aria-hidden
                className="absolute top-1/2 -right-16 hidden size-80 -translate-y-1/2 rounded-full border border-white/10 lg:block"
              >
                <div className="absolute inset-8 rounded-full border border-dashed border-white/10" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase">
                    Open / 2026
                  </span>
                </div>
                <span className="absolute top-1/2 -left-1 size-2 rounded-full bg-[#ff8a5c]" />
              </div>
              <div className="relative">
                <SectionLabel no="05" label="联系" />
                <h2 className="mt-6 max-w-2xl text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-white">
                  聊聊流程
                  <br />
                  <span className="landing-gradient-text">可以怎么维护。</span>
                </h2>
                <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-white/55">
                  在看新的工作机会，也愿意聊聊流程梳理、客户跟进和跨文化沟通可以怎么做。
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild className={PRIMARY_BUTTON}>
                    <a href={`mailto:${landing.email}`}>
                      <MailIcon className="size-4" />
                      {landing.email}
                    </a>
                  </Button>
                  <Button asChild className={GHOST_BUTTON}>
                    <Link to="/print" search={{ auto: true }}>
                      下载 PDF
                    </Link>
                  </Button>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.1em] text-white/45 uppercase">
                  <span className="inline-flex items-center gap-2">
                    <MapPinIcon className="size-3.5" />
                    {landing.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <PhoneIcon className="size-3.5" />
                    <PhoneReveal phone={landing.phone} />
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-[#22d3ee]" />
                    {landing.status}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 font-mono text-[9px] tracking-[0.16em] text-white/35 uppercase sm:px-6">
          <span>© 2026 {landing.name} / {landing.role}</span>
          <span>Built with React · Motion · shadcn/ui</span>
          <button
            type="button"
            onClick={() => scrollTo('top')}
            className="transition hover:text-white"
          >
            Back to top ↑
          </button>
        </div>
      </footer>
    </div>
  )
}
