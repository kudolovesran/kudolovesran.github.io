import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  no: string
  title: string
  en: string
  meta?: string
  children: ReactNode
}

export function Section({ id, no, title, en, meta, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <header className="mb-6 flex items-center gap-3">
        <span className="font-mono text-[11px] text-brand">{no}</span>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <span className="hidden font-mono text-[10px] tracking-[0.16em] text-ink-3 uppercase sm:inline">
          {en}
        </span>
        <span className="h-px flex-1 bg-line" />
        {meta && <span className="font-mono text-[11px] text-ink-3">{meta}</span>}
      </header>
      {children}
    </section>
  )
}
