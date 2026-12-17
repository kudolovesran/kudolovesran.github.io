import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark' | 'auto'

export type Accent =
  | 'ember'
  | 'ocean'
  | 'forest'
  | 'rose'
  | 'violet'
  | 'sand'
  | 'ink'

export type AccentPreset = {
  id: Accent
  label: string
  en: string
  /** 菜单里的四色预览：[底色, 主色, 亮主色, 深主色] */
  swatch: [string, string, string, string]
}

export const ACCENTS: AccentPreset[] = [
  { id: 'ember', label: '暖橙', en: 'Ember', swatch: ['#fff7ef', '#f0851f', '#ffb347', '#dd6b02'] },
  { id: 'ocean', label: '海蓝', en: 'Ocean', swatch: ['#eef4ff', '#2563eb', '#60a5fa', '#1e40af'] },
  { id: 'forest', label: '松绿', en: 'Forest', swatch: ['#eef8f2', '#12855a', '#4ecf9a', '#0a6b48'] },
  { id: 'rose', label: '胭脂', en: 'Rose', swatch: ['#fdf0f5', '#d6336c', '#f783ab', '#a61e4d'] },
  { id: 'violet', label: '暮紫', en: 'Violet', swatch: ['#f5f0ff', '#7c3aed', '#b08bff', '#5b21b6'] },
  { id: 'sand', label: '燕麦', en: 'Sand', swatch: ['#faf4e8', '#a16207', '#d9a441', '#7c4a05'] },
  { id: 'ink', label: '墨白', en: 'Ink', swatch: ['#f5f5f5', '#1a1a1a', '#5a5a5a', '#000000'] },
]

const MODE_KEY = 'resume-theme'
const ACCENT_KEY = 'resume-accent'

function readTheme(): Theme {
  if (typeof localStorage === 'undefined') return 'auto'
  const value = localStorage.getItem(MODE_KEY)
  return value === 'light' || value === 'dark' || value === 'auto' ? value : 'auto'
}

function isAccent(value: string | null): value is Accent {
  return ACCENTS.some((item) => item.id === value)
}

function readAccent(): Accent {
  if (typeof localStorage === 'undefined') return 'ember'
  const value = localStorage.getItem(ACCENT_KEY)
  return isAccent(value) ? value : 'ember'
}

let theme: Theme = readTheme()
let accent: Accent = readAccent()
const listeners = new Set<() => void>()

function systemPrefersDark() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
}

export function resolveTheme(value: Theme): 'light' | 'dark' {
  if (value === 'auto') return systemPrefersDark() ? 'dark' : 'light'
  return value
}

function applyTheme() {
  if (typeof document === 'undefined') return
  const resolved = resolveTheme(theme)
  const root = document.documentElement
  root.classList.toggle('dark', resolved === 'dark')
  root.dataset.accent = accent
  root.style.colorScheme = resolved
}

function notify() {
  listeners.forEach((listener) => listener())
}

export function setTheme(next: Theme) {
  theme = next
  try {
    localStorage.setItem(MODE_KEY, next)
  } catch {
    // 隐私模式下写不进去也无妨，本次会话依然生效
  }
  applyTheme()
  notify()
}

export function toggleTheme() {
  setTheme(resolveTheme(theme) === 'dark' ? 'light' : 'dark')
}

export function setAccent(next: Accent) {
  accent = next
  try {
    localStorage.setItem(ACCENT_KEY, next)
  } catch {
    // 同上
  }
  applyTheme()
  notify()
}

export function initTheme() {
  applyTheme()
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const onChange = () => {
    if (theme === 'auto') {
      applyTheme()
      notify()
    }
  }
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useTheme() {
  const current = useSyncExternalStore<Theme>(
    subscribe,
    () => theme,
    () => 'auto',
  )
  return {
    theme: current,
    resolved: resolveTheme(current),
    setTheme,
    toggleTheme,
  }
}

export function useAccent() {
  const current = useSyncExternalStore<Accent>(
    subscribe,
    () => accent,
    () => 'ember',
  )
  return {
    accent: current,
    preset: ACCENTS.find((item) => item.id === current) ?? ACCENTS[0]!,
    setAccent,
  }
}
