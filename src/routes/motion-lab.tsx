import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeftIcon } from '../components/Icons'
import { MotionLab } from '../components/motion-lab/motion-lab'

export const Route = createFileRoute('/motion-lab')({
  head: () => ({
    meta: [
      { title: 'Motion Lab · 祁婧' },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: MotionLabPage,
})

function MotionLabPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 pt-10 pb-24 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-ink-3 uppercase transition hover:text-brand"
      >
        <ArrowLeftIcon className="size-3.5" />
        返回简历
      </Link>

      <header className="mt-8">
        <p className="font-mono text-[10px] tracking-[0.18em] text-ink-3 uppercase">
          MOTION LAB / EXPERIMENTS
        </p>
        <h1 className="mt-2 text-[clamp(2.5rem,6vw,4rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
          动效实验台
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-2">
          React · shadcn/ui · Motion。这里只做交互验证，不改动简历主站。
        </p>
      </header>

      <div className="mt-8">
        <MotionLab />
      </div>
    </div>
  )
}
