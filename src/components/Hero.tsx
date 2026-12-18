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

type HeroProps = {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="relative mx-auto grid max-w-[1152px] items-center gap-12 px-5 pt-14 pb-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_15rem] md:pt-20 md:pb-16">
        <div>
          <span
            className="rise inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-ink-2 uppercase"
            style={{ animationDelay: '40ms' }}
          >
            <span className="status-dot" aria-hidden />
            {profile.status}
            <span className="text-ink-3">/</span>
            <span className="text-ink-3">2026</span>
          </span>

          <h1
            className="rise mt-6 text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.92] font-semibold tracking-[-0.045em]"
            style={{ animationDelay: '90ms' }}
          >
            <span className="hero-name">{profile.name}</span>
            <span className="ml-3 align-middle font-mono text-[0.16em] font-normal tracking-[0.18em] text-ink-3 uppercase">
              / {profile.latin}
            </span>
          </h1>

          <p
            className="rise mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-ink-2"
            style={{ animationDelay: '140ms' }}
          >
            <span className="font-mono text-[11px] tracking-[0.16em] text-ink uppercase">
              {profile.role}
            </span>
            <span className="hidden h-3 w-px bg-ink sm:block" />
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
            className="rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.08em] text-ink-3 uppercase"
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

        <div
          className="rise relative mx-auto w-52 sm:w-56"
          style={{ animationDelay: '160ms' }}
        >
          <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand-2 via-brand to-brand-3 shadow-[0_30px_60px_-30px_var(--c-brand-glow)]">
            <div className="dotgrid opacity-20" aria-hidden />
            <span className="absolute top-2 left-2 size-2 border border-white/50" aria-hidden />
            <span className="absolute top-2 right-2 size-2 border border-white/50" aria-hidden />

            <div className="absolute inset-0 grid place-items-center">
              <span className="text-[7rem] leading-none font-semibold tracking-[-0.06em] text-white/95 select-none">
                {profile.name.slice(0, 1)}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/20 bg-black/10 px-4 py-2 font-mono text-[9px] tracking-[0.14em] text-white/90 uppercase">
              <span>Since {profile.since}</span>
              <span>{profile.location.split(' · ')[0]}</span>
            </div>
          </div>

          <div className="absolute top-6 -right-3 rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[9px] tracking-[0.1em] text-ink-3">
            Coze · Dify
          </div>
          <div className="absolute bottom-14 -left-3 rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[9px] tracking-[0.1em] text-ink-3">
            英语 · 流程
          </div>
        </div>
      </div>
    </section>
  )
}
