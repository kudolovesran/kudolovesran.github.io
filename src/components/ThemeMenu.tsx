import { useEffect, useRef, useState } from 'react'
import { ACCENTS, useAccent } from '../lib/theme'
import { cn } from '../lib/cn'
import { CheckIcon, ChevronDownIcon } from './Icons'

export function ThemeMenu() {
  const { accent, preset, setAccent } = useAccent()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`切换配色，当前为${preset.label}`}
        className={cn(
          'flex items-center gap-2 rounded-full border border-line bg-surface/70 py-1 pr-2 pl-1.5 text-xs transition hover:border-brand/50 hover:text-ink',
          open ? 'border-brand/50 text-ink' : 'text-ink-2',
        )}
      >
        <span
          className="grid size-5 shrink-0 grid-cols-2 gap-[2px] rounded-[5px] border border-line p-[3px]"
          style={{ backgroundColor: preset.swatch[0] }}
          aria-hidden
        >
          <i className="rounded-full" style={{ backgroundColor: preset.swatch[1] }} />
          <i className="rounded-full" style={{ backgroundColor: preset.swatch[2] }} />
          <i className="rounded-full" style={{ backgroundColor: preset.swatch[3] }} />
          <i className="rounded-full bg-ink/50" />
        </span>
        <span className="hidden sm:inline">{preset.label}</span>
        <ChevronDownIcon
          className={cn('size-3 text-ink-3 transition duration-200', open && 'rotate-180')}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="配色主题"
          className="palette-in absolute right-0 z-50 mt-2 w-60 rounded-xl border border-line bg-surface p-1.5 shadow-[0_28px_70px_-34px_rgba(0,0,0,0.45)]"
        >
          <p className="px-2.5 pt-1.5 pb-2 font-mono text-[10px] tracking-[0.16em] text-ink-3 uppercase">
            配色
          </p>

          {ACCENTS.map((item) => {
            const active = item.id === accent
            return (
              <button
                key={item.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setAccent(item.id)
                  setOpen(false)
                }}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition',
                  active
                    ? 'bg-brand-soft text-brand'
                    : 'text-ink-2 hover:bg-soft hover:text-ink',
                )}
              >
                <span
                  className="grid size-6 shrink-0 grid-cols-2 gap-0.5 rounded-md border border-line p-1"
                  style={{ backgroundColor: item.swatch[0] }}
                  aria-hidden
                >
                  <i className="size-1.5 rounded-full" style={{ backgroundColor: item.swatch[1] }} />
                  <i className="size-1.5 rounded-full" style={{ backgroundColor: item.swatch[2] }} />
                  <i className="size-1.5 rounded-full" style={{ backgroundColor: item.swatch[3] }} />
                  <i className="size-1.5 rounded-full opacity-40" style={{ backgroundColor: item.swatch[1] }} />
                </span>
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                <span className="font-mono text-[9px] tracking-wide text-ink-3 uppercase">
                  {item.en}
                </span>
                {active && <CheckIcon className="size-3.5 shrink-0 text-brand" />}
              </button>
            )
          })}

          <p className="mt-1 border-t border-line px-2.5 pt-2 pb-1 text-[11px] leading-relaxed text-ink-3">
            配色选择会被记住，明暗用右上角的按钮切换。
          </p>
        </div>
      )}
    </div>
  )
}
