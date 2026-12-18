import { Link } from '@tanstack/react-router'
import type { Profile } from '../data/resume'
import {
  ArrowRightIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
} from './Icons'
import { PhoneReveal } from './PhoneReveal'
import { Button } from './ui/button'
import { DotPattern } from './magic/dot-pattern'

type HeroProps = {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="aurora" aria-hidden />
      <DotPattern className="dot-mask text-ink-3/35" width={24} height={24} />

      <div className="relative mx-auto grid max-w-[1152px] items-center gap-12 px-5 pt-14 pb-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_17rem] md:pt-20 md:pb-16">
        <div>
          <span
            className="rise inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-[11px] text-ink-2 backdrop-blur"
            style={{ animationDelay: '40ms' }}
          >
            <span className="status-dot" aria-hidden />
            {profile.status}
            <span className="text-ink-3">·</span>
            <span className="font-mono text-ink-3">2026</span>
          </span>

          <h1
            className="rise mt-5 text-[3.25rem] leading-[1.02] font-semibold tracking-tight sm:text-6xl md:text-[4.25rem]"
            style={{ animationDelay: '90ms' }}
          >
            <span className="hero-name">{profile.name}</span>
            <span className="ml-3 align-middle text-[0.38em] font-normal text-ink-3">
              / {profile.latin}
            </span>
          </h1>

          <p
            className="rise mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-ink-2"
            style={{ animationDelay: '140ms' }}
          >
            <span className="font-medium text-ink">{profile.role}</span>
            <span className="hidden h-3.5 w-px bg-line-strong sm:block" />
            <span>{profile.tagline}</span>
          </p>

          <div
            className="rise no-print mt-7 flex flex-wrap items-center gap-2.5"
            style={{ animationDelay: '190ms' }}
          >
            <Button asChild>
              <Link to="/experience">
                查看经历
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/print" search={{ auto: true }}>
                <PrinterIcon className="size-4" />
                下载 PDF
              </Link>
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

          <div
            className="rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-ink-3"
            style={{ animationDelay: '240ms' }}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="size-3.5" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-brand"
            >
              <MailIcon className="size-3.5" />
              {profile.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <PhoneIcon className="size-3.5" />
              <PhoneReveal phone={profile.phone} />
            </span>
          </div>
        </div>

        <div className="rise relative mx-auto w-52 sm:w-56" style={{ animationDelay: '160ms' }}>
          <div
            className="absolute -inset-8 rounded-full bg-brand/15 blur-3xl"
            aria-hidden
          />
          <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand-2 via-brand to-brand-3 shadow-[0_30px_60px_-30px_var(--c-brand-glow)]">
            <div className="dotgrid opacity-25" aria-hidden />
            <div className="absolute inset-0 grid place-items-center">
              <span className="text-[5.5rem] leading-none font-semibold text-white/95 select-none">
                {profile.name.slice(0, 1)}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/15 px-4 py-2 font-mono text-[10px] tracking-wider text-white/90 backdrop-blur-sm">
              <span>Since {profile.since}</span>
              <span>{profile.location.split(' · ')[0]}</span>
            </div>
          </div>

          <div className="absolute top-8 -right-4 rotate-6 rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-[10px] text-ink-3 shadow-sm">
            Coze · Dify
          </div>
          <div className="absolute bottom-16 -left-5 -rotate-3 rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-[10px] text-ink-3 shadow-sm">
            英语 · 流程
          </div>
        </div>
      </div>
    </section>
  )
}
