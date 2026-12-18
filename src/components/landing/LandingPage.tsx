import { Link } from '@tanstack/react-router'
import { motion, useReducedMotion } from 'motion/react'
import { landing } from '../../data/landing'
import { ArrowRightIcon } from '../Icons'
import { Button } from '../ui/button'
import { CanvasText } from '../ui/canvas-text'

const PRIMARY_BUTTON =
  'h-11 rounded-full border-white bg-white px-6 font-sans text-sm font-medium tracking-normal text-black hover:bg-white/90 hover:text-black'
const GHOST_BUTTON =
  'h-11 rounded-full border-white/20 bg-transparent px-6 font-sans text-sm font-medium tracking-normal text-white hover:border-white/60 hover:bg-white/5 hover:text-white'

/** 首屏第二行：保留原来的品牌渐变，叠加 canvas 曲线的流光 */
const HEADLINE_FILL = ['#ff8a5c', '#ffb36b', '#f3a0a8', '#c79cf0', '#a78bfa', '#6fc3f7', '#22d3ee']

const HEADLINE_LINES = [
  'rgba(255, 255, 255, 0.4)',
  'rgba(255, 255, 255, 0.34)',
  'rgba(255, 255, 255, 0.29)',
  'rgba(255, 255, 255, 0.24)',
  'rgba(255, 255, 255, 0.2)',
  'rgba(255, 255, 255, 0.16)',
  'rgba(255, 255, 255, 0.12)',
  'rgba(255, 255, 255, 0.09)',
  'rgba(255, 255, 255, 0.06)',
  'rgba(255, 255, 255, 0.03)',
]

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
  const reduce = useReducedMotion()

  return (
    <div id="top" className="landing">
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
                  className="mt-6 text-[clamp(2.1rem,5vw,4.1rem)] leading-[1.06] font-display text-white"
                >
                  <span className="block whitespace-nowrap">{landing.headline[0]}</span>
                  <CanvasText
                    text={landing.headline[1]}
                    className="block whitespace-nowrap"
                    backgroundClassName="bg-[#ff6b2c]"
                    fillColors={HEADLINE_FILL}
                    colors={HEADLINE_LINES}
                    lineGap={4}
                    animationDuration={20}
                  />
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
      </main>
    </div>
  )
}
