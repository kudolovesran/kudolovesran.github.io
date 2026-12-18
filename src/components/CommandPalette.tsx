import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { resumeQueryOptions } from '../api/resume'
import { onOpenPalette } from '../lib/palette'
import { useTheme, useAccent, ACCENTS } from '../lib/theme'
import { PAGES } from '../lib/pages'
import { cn } from '../lib/cn'
import { CheckIcon, SearchIcon } from './Icons'

type PaletteItem = {
  id: string
  group: string
  label: string
  hint?: string
  glyph: string
  run: () => void
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const [flash, setFlash] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { data } = useQuery(resumeQueryOptions)
  const { resolved, toggleTheme } = useTheme()
  const { accent, setAccent } = useAccent()

  const isMac =
    typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent)

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setCursor(0)
  }, [])

  const openPalettePanel = useCallback(() => {
    setOpen(true)
    setQuery('')
    setCursor(0)
  }, [])

  /* ⌘K / Ctrl+K */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
        setQuery('')
        setCursor(0)
        return
      }
      if (event.key === 'Escape') {
        setOpen((current) => {
          if (!current) return current
          setQuery('')
          setCursor(0)
          return false
        })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    const unsubscribe = onOpenPalette(openPalettePanel)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      unsubscribe()
    }
  }, [openPalettePanel])

  /* 打开时锁滚动、聚焦输入框 */
  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 10)
    return () => {
      document.body.style.overflow = original
      window.clearTimeout(timer)
    }
  }, [open])

  /* 选中项滚动进视野 */
  useEffect(() => {
    if (!open) return
    document
      .querySelector<HTMLElement>(`[data-palette-index="${cursor}"]`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [cursor, open])

  const items = useMemo<PaletteItem[]>(() => {
    const list: PaletteItem[] = []

    for (const page of PAGES) {
      list.push({
        id: `nav-${page.id}`,
        group: '导航',
        label: page.label,
        hint: page.en,
        glyph: page.no,
        run: () => {
          close()
          void navigate({ to: page.to })
        },
      })
    }

    for (const project of data?.projects ?? []) {
      list.push({
        id: `project-${project.slug}`,
        group: '成果',
        label: project.name,
        hint: project.year,
        glyph: '↗',
        run: () => {
          close()
          void navigate({ to: '/work/$slug', params: { slug: project.slug } })
        },
      })
    }

    list.push({
      id: 'action-theme',
      group: '外观',
      label: resolved === 'dark' ? '切换到浅色主题' : '切换到深色主题',
      hint: '明暗',
      glyph: '◐',
      run: () => {
        toggleTheme()
        close()
      },
    })

    for (const item of ACCENTS) {
      list.push({
        id: `accent-${item.id}`,
        group: '外观',
        label: `配色：${item.label}`,
        hint: item.en,
        glyph: item.id === accent ? '●' : '○',
        run: () => {
          setAccent(item.id)
          close()
        },
      })
    }

    list.push({
      id: 'action-print',
      group: '操作',
      label: '打印 / 导出 PDF',
      hint: 'A4',
      glyph: '⎙',
      run: () => {
        close()
        void navigate({ to: '/print', search: { auto: true } })
      },
    })

    list.push({
      id: 'action-copy',
      group: '操作',
      label: '复制邮箱地址',
      hint: data?.profile.email,
      glyph: '✉',
      run: () => {
        const email = data?.profile.email
        if (!email) return
        void navigator.clipboard
          .writeText(email)
          .then(() => setFlash('邮箱已复制到剪贴板'))
          .catch(() => setFlash('复制失败，请手动选择'))
          .finally(() => {
            window.setTimeout(() => setFlash(null), 1800)
          })
      },
    })

    if (data?.profile.website) {
      list.push({
        id: 'action-site',
        group: '操作',
        label: `打开${data.profile.websiteLabel}`,
        hint: '链接',
        glyph: '◉',
        run: () => {
          close()
          window.open(data.profile.website, '_blank', 'noreferrer')
        },
      })
    }

    return list
  }, [data, navigate, resolved, accent, close, setAccent, toggleTheme])

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) return items
    return items.filter((item) =>
      `${item.label} ${item.hint ?? ''} ${item.group}`.toLowerCase().includes(keyword),
    )
  }, [items, query])

  useEffect(() => {
    setCursor(0)
  }, [query])

  if (!open) return null

  let lastGroup = ''

  return (
    <div className="no-print fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]">
      <button
        type="button"
        aria-label="关闭命令面板"
        onClick={close}
        className="absolute inset-0 cursor-default bg-black/45 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="命令面板"
        className="palette-in relative w-full max-w-[560px] overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon className="size-4 shrink-0 text-ink-3" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setCursor((value) => Math.min(value + 1, filtered.length - 1))
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                setCursor((value) => Math.max(value - 1, 0))
              } else if (event.key === 'Enter') {
                event.preventDefault()
                filtered[cursor]?.run()
              } else if (event.key === 'Escape') {
                event.preventDefault()
                close()
              }
            }}
            placeholder="搜索页面、成果或操作…"
            className="h-12 w-full bg-transparent text-sm text-ink placeholder:text-ink-3 focus:outline-none"
            aria-label="搜索"
          />
          <kbd className="kbd shrink-0">{isMac ? '⌘' : 'Ctrl'} K</kbd>
        </div>

        <ul className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-8 text-center text-sm text-ink-3">
              没有匹配的结果，换个关键词试试。
            </li>
          )}

          {filtered.map((item, index) => {
            const showGroup = item.group !== lastGroup
            lastGroup = item.group
            return (
              <li key={item.id}>
                {showGroup && (
                  <p className="px-2.5 pt-3 pb-1 font-mono text-[10px] tracking-wider text-ink-3 uppercase">
                    {item.group}
                  </p>
                )}
                <button
                  type="button"
                  data-palette-index={index}
                  onMouseMove={() => setCursor(index)}
                  onClick={item.run}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition',
                    index === cursor ? 'bg-brand-soft text-brand' : 'text-ink-2',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-6 shrink-0 place-items-center rounded-md border font-mono text-[11px]',
                      index === cursor
                        ? 'border-brand/40 bg-surface text-brand'
                        : 'border-line bg-soft text-ink-3',
                    )}
                  >
                    {item.glyph}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.hint && (
                    <span className="shrink-0 truncate font-mono text-[10px] text-ink-3">
                      {item.hint}
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3 border-t border-line px-4 py-2 font-mono text-[10px] text-ink-3">
          <span className="flex items-center gap-1">
            <kbd className="kbd">↑</kbd>
            <kbd className="kbd">↓</kbd>
            选择
          </span>
          <span className="flex items-center gap-1">
            <kbd className="kbd">↵</kbd>
            执行
          </span>
          <span className="ml-auto flex items-center gap-1.5 text-brand">
            {flash ? (
              <>
                <CheckIcon className="size-3" />
                {flash}
              </>
            ) : (
              '在线简历'
            )}
          </span>
        </div>
      </div>
    </div>
  )
}
