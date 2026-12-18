import type { Accent } from '../lib/theme'
import { ACCENTS, useAccent } from '../lib/theme'
import { ChevronDownIcon } from './Icons'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'

export function ThemeMenu() {
  const { accent, preset, setAccent } = useAccent()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`切换配色，当前为${preset.label}`}
          className="flex items-center gap-2 rounded-full border border-line bg-surface/70 py-1 pr-2 pl-1.5 font-mono text-[11px] tracking-[0.08em] text-ink-3 uppercase transition hover:border-brand hover:text-brand data-[state=open]:border-brand data-[state=open]:text-brand"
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
          <ChevronDownIcon className="size-3 text-ink-3" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>配色</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={accent}
          onValueChange={(value) => setAccent(value as Accent)}
        >
          {ACCENTS.map((item) => (
            <DropdownMenuRadioItem key={item.id} value={item.id}>
              <span
                className="grid size-6 shrink-0 grid-cols-2 gap-0.5 rounded-md border border-line p-1"
                style={{ backgroundColor: item.swatch[0] }}
                aria-hidden
              >
                <i className="size-1.5 rounded-full" style={{ backgroundColor: item.swatch[1] }} />
                <i className="size-1.5 rounded-full" style={{ backgroundColor: item.swatch[2] }} />
                <i className="size-1.5 rounded-full" style={{ backgroundColor: item.swatch[3] }} />
                <i
                  className="size-1.5 rounded-full opacity-40"
                  style={{ backgroundColor: item.swatch[1] }}
                />
              </span>
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              <span className="font-mono text-[9px] tracking-wide text-ink-3 uppercase">
                {item.en}
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <p className="px-2.5 pt-1 pb-1 text-[11px] leading-relaxed text-ink-3">
          配色选择会被记住，明暗用右上角的按钮切换。
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
