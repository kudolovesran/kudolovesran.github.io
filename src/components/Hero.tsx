import { Link } from '@tanstack/react-router'
import { useState } from 'react'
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

const FOCUS = ['AI 工作流维护', '流程自动化', '客户体验']

export function Hero({ profile }: HeroProps) {
  const [imageOk, setImageOk] = useState(true)
  const rawImage = (profile.heroImage ?? '').trim()
  const imageSrc = rawImage
    ? /^(https?:)?\/\//.test(rawImage) || rawImage.startsWith('data:')
      ? rawImage
      : `${import.meta.env.BASE_URL}${rawImage.replace(/^\/+/, '')}`
    : ''
  const showImage = Boolean(imageSrc) && imageOk

  return (
    <section className="relative overflow-hidden border-b border-line">
      <span aria-hidden className="hero-corner hero-corner-tl" />
      <span aria-hidden className="hero-corner hero-corner-tr" />
      <span aria-hidden className="hero-corner hero-corner-bl" />
      <span aria-hidden className="hero-corner hero-corner-br" />

      <div className="relative mx-auto max-w-[1152px] px-5 pt-8 pb-8 sm:px-6 md:pt-10">
        <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-[10px] tracking-[0.18em] text-ink-3 uppercase">
          <span>PROFILE / 01</span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="size-1.5 rounded-full bg-brand" />
            OPEN TO WORK · 2026
          </span>
          <span>CN / XIAMEN</span>
        </div>

        <div className="mt-10 grid items-center gap-14 md:grid-cols-[minmax(0,1fr)_20rem] md:mt-14">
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

            <div className="mt-10 border-t border-line pt-4">
              <p className="font-mono text-[9px] tracking-[0.2em] text-ink-3 uppercase">
                [ FOCUS ]
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {FOCUS.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-2 text-[13px] text-ink-2"
                  >
                    <span className="font-mono text-[10px] text-brand">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span className="flex-1 border-b border-dotted border-line pb-1">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="rise relative mx-auto w-52 sm:w-60"
            style={{ animationDelay: '160ms' }}
          >
            <div
              aria-hidden
              className="hero-orbit hidden xl:block"
              style={{ inset: '-3.5rem' }}
            >
              <span className="absolute top-1/2 -right-1 size-2 rounded-full bg-brand" />
            </div>
            <div
              aria-hidden
              className="hero-orbit hero-orbit-slow hidden xl:block"
              style={{ inset: '-5.5rem' }}
            >
              <span className="absolute top-1/3 -left-1 size-1.5 rounded-full bg-ink-3/60" />
            </div>

            <div className="absolute -top-7 left-0 hidden items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-ink-3 uppercase xl:flex">
              <span className="size-1.5 rounded-full bg-brand" />
              AI WORKFLOW
              <span className="h-px w-10 bg-ink/25" />
            </div>

            <div className="absolute top-1/2 -right-24 hidden rotate-90 font-mono text-[9px] tracking-[0.16em] text-ink-3 uppercase xl:block">
              BASED IN XIAMEN
            </div>

            <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand-2 via-brand to-brand-3 shadow-[0_30px_60px_-30px_var(--c-brand-glow)]">
              {showImage ? (
                <>
                  <img
                    src={imageSrc}
                    alt={`${profile.name} 的照片或 3D 渲染`}
                    className={`absolute inset-0 h-full w-full ${
                      profile.heroImageFit === 'contain'
                        ? 'object-contain'
                        : 'object-cover'
                    }`}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    onError={() => setImageOk(false)}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  />
                </>
              ) : (
                <>
                  <div className="dotgrid opacity-20" aria-hidden />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="text-[7rem] leading-none font-semibold tracking-[-0.06em] text-white/95 select-none">
                      {profile.name.slice(0, 1)}
                    </span>
                  </div>
                </>
              )}

              <span className="absolute top-2 left-2 size-2 border border-white/50" aria-hidden />
              <span className="absolute top-2 right-2 size-2 border border-white/50" aria-hidden />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/20 bg-black/30 px-4 py-2 font-mono text-[9px] tracking-[0.14em] text-white/90 uppercase backdrop-blur-sm">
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

            <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-[10px]">
              <div className="bg-canvas px-3 py-2">
                <p className="font-mono text-[8px] tracking-[0.16em] text-ink-3 uppercase">
                  Base
                </p>
                <p className="mt-1 text-ink-2">福建 · 厦门</p>
              </div>
              <div className="bg-canvas px-3 py-2">
                <p className="font-mono text-[8px] tracking-[0.16em] text-ink-3 uppercase">
                  Status
                </p>
                <p className="mt-1 text-ink-2">就职机会开放</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-line pt-3 font-mono text-[9px] tracking-[0.18em] text-ink-3 uppercase">
          <span>SCROLL / 02 — 06</span>
          <span className="hidden sm:inline">PORTFOLIO 2026</span>
          <span className="hidden md:inline">SET IN XIAMEN</span>
        </div>
      </div>
    </section>
  )
}
