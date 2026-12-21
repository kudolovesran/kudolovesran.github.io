import { createFileRoute } from '@tanstack/react-router'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import {
  GlassRefraction,
  useStageSnapshot,
} from '../components/glass-lab/GlassRefraction'
import { cn } from '../lib/cn'

export const Route = createFileRoute('/glass-lab')({
  head: () => ({
    meta: [{ title: '液态玻璃试验 · 祁婧' }],
  }),
  component: GlassLabPage,
})

const COPY = {
  label: '经历 01 / EXPERIENCE',
  role: '机票方案专员',
  company: '厦门找到旅行有限公司',
  chips: ['Eterm', '报价方案', '客户跟进', '成本优化'],
}

function DemoCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between p-5 sm:p-6">
      <p className="font-mono text-[9px] tracking-[0.22em] text-white/65 uppercase">
        {COPY.label}
      </p>
      <div>
        <p
          className={
            compact
              ? 'font-display text-[1.35rem] leading-tight text-white'
              : 'font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight text-white'
          }
        >
          {COPY.role}
        </p>
        <p className="mt-1.5 text-[13px] text-white/65">{COPY.company}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {COPY.chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/70"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  )
}

function GlassCardDemo({
  mode,
  multi,
  snapshot,
  stageRef,
  capturing,
  onFirstHover,
  onDraw,
}: {
  mode: 'always' | 'hover' | 'off'
  multi: boolean
  snapshot: ReturnType<typeof useStageSnapshot>['snapshot']
  stageRef: RefObject<HTMLDivElement | null>
  capturing: boolean
  onFirstHover: () => void
  onDraw: (ms: number, width: number, height: number) => void
}) {
  const [hovered, setHovered] = useState(false)
  const active = mode === 'always' || (mode === 'hover' && hovered)

  return (
    <div
      className={cn(
        'relative',
        multi ? 'h-[240px] w-full max-w-[360px]' : 'h-[300px] w-full max-w-[560px]',
      )}
      onPointerEnter={() => {
        setHovered(true)
        onFirstHover()
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <GlassRefraction
        snapshot={snapshot}
        stageRef={stageRef}
        radius={22}
        blur={7}
        edgeStrength={20}
        rimStrength={8}
        darken={0.3}
        enabled={active}
        onDraw={onDraw}
        className="relative h-full w-full overflow-hidden rounded-[22px]"
      >
        <div
          aria-hidden
          className={
            active
              ? 'absolute inset-0 rounded-[22px] ring-1 ring-white/15'
              : 'absolute inset-0 rounded-[22px] border border-white/15 bg-white/[0.06] backdrop-blur-2xl'
          }
        />
        <DemoCard compact={multi} />
      </GlassRefraction>

      {mode === 'hover' && hovered && !snapshot && (
        <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white/70 uppercase backdrop-blur">
          {capturing ? '采样中…' : '等待采样'}
        </span>
      )}
    </div>
  )
}

function GlassLabPage() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<'always' | 'hover' | 'off'>('hover')
  const [preload, setPreload] = useState(true)
  const [preloadReady, setPreloadReady] = useState(false)
  const [firstHovered, setFirstHovered] = useState(false)
  const [multi, setMulti] = useState(false)
  const [revision, setRevision] = useState(0)
  const [draw, setDraw] = useState<{ ms: number; width: number; height: number } | null>(null)

  const wantsSnapshot =
    mode === 'always' || (mode === 'hover' && (preloadReady || firstHovered))

  const { snapshot, error, capturing, clear } = useStageSnapshot(
    stageRef,
    wantsSnapshot,
    revision,
  )

  useEffect(() => {
    if (mode !== 'hover' || !preload) {
      setPreloadReady(false)
      return
    }
    const timer = window.setTimeout(() => setPreloadReady(true), 1000)
    return () => window.clearTimeout(timer)
  }, [mode, preload])

  const handleDraw = useCallback((ms: number, width: number, height: number) => {
    setDraw({ ms, width, height })
  }, [])

  const remeasure = () => {
    setRevision((value) => value + 1)
    setDraw(null)
  }

  const clearCache = () => {
    clear()
    setFirstHovered(false)
    setDraw(null)
  }

  const cards = multi ? 4 : 1

  return (
    <main className="mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-6">
      <header className="max-w-2xl">
        <p className="font-mono text-[10px] tracking-[0.22em] text-[#ff8a5c] uppercase">
          Glass lab / WebGL
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.04] text-white">
          真实的边缘折射，值得上四栏吗？
        </h1>
        <p className="mt-4 text-[14px] leading-relaxed text-white/55">
          这一页用 WebGL 采样舞台截图，在圆角边缘做位移与模糊，效果接近 dashersw/liquid-glass-js。
          默认是「悬停触发」：卡片平时是 CSS 玻璃，鼠标压上去才截图并变成折射透镜。
        </p>
      </header>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="flex rounded-full border border-white/15 bg-white/5 p-0.5">
          {(
            [
              ['always', '始终'],
              ['hover', '悬停'],
              ['off', '关闭'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value)}
              className={cn(
                'rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition',
                mode === value
                  ? 'bg-white/15 text-white'
                  : 'text-white/45 hover:text-white',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === 'hover' && (
          <label className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] text-white/70 uppercase">
            <input
              type="checkbox"
              checked={preload}
              onChange={(event) => setPreload(event.target.checked)}
              className="size-3.5 accent-[#ff6b2c]"
            />
            空闲预采样
          </label>
        )}

        <button
          type="button"
          onClick={() => setMulti((value) => !value)}
          className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] text-white/70 uppercase transition hover:border-white/35 hover:text-white"
        >
          {multi ? '4 个实例' : '1 个实例'}
        </button>

        <button
          type="button"
          onClick={remeasure}
          className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] text-white/70 uppercase transition hover:border-white/35 hover:text-white"
        >
          重新采样
        </button>

        {mode === 'hover' && (
          <button
            type="button"
            onClick={clearCache}
            className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] text-white/70 uppercase transition hover:border-white/35 hover:text-white"
          >
            清除缓存
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[10px] tracking-[0.08em] text-white/40 uppercase">
        <span>
          截图：{capturing ? '进行中…' : snapshot ? `${snapshot.captureMs} ms` : '—'}
        </span>
        <span>
          单卡绘制：{draw ? `${draw.ms.toFixed(1)} ms · ${draw.width}×${draw.height}` : '—'}
        </span>
        <span>
          四卡估算：{draw ? `${(draw.ms * 4).toFixed(0)} ms（一次性）` : '—'}
        </span>
        <span>实例：{cards}</span>
        <span>
          纹理：{snapshot ? `${snapshot.width}×${snapshot.height}` : '—'}
        </span>
      </div>

      {error && (
        <p className="mt-3 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-[12px] text-red-200">
          html2canvas 采样失败：{error}。下面的卡片会自动回落到 CSS 玻璃。
        </p>
      )}

      <section
        ref={stageRef}
        className="relative mt-6 h-[640px] overflow-hidden rounded-3xl border border-white/10"
        style={{
          background:
            'linear-gradient(125deg, #1b1035 0%, #0b0b12 42%, #0b1a24 72%, #241029 100%)',
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.55,
          }}
        />
        <div
          aria-hidden
          className="absolute -top-24 -left-24 size-[420px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(124,58,237,0.55), rgba(124,58,237,0) 68%)',
          }}
        />
        <div
          aria-hidden
          className="absolute top-10 -right-24 size-[380px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, rgba(236,72,153,0.5), rgba(236,72,153,0) 68%)',
          }}
        />
        <div
          aria-hidden
          className="absolute -bottom-28 left-1/3 size-[400px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 45% 45%, rgba(34,211,238,0.45), rgba(34,211,238,0) 68%)',
          }}
        />

        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0 2px, transparent 2px 46px)',
            maskImage:
              'radial-gradient(ellipse 70% 70% at 50% 50%, #000 20%, transparent 85%)',
            opacity: 0.9,
          }}
        />

        <p
          aria-hidden
          className="absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 text-center font-display text-[clamp(4rem,12vw,8.5rem)] leading-[0.9] text-white/15"
        >
          REFRACTION
          <br />
          LIQUID GLASS
        </p>

        <div
          className={
            multi
              ? 'absolute inset-0 grid grid-cols-1 place-items-center gap-4 p-6 sm:grid-cols-2'
              : 'absolute inset-0 grid place-items-center p-6'
          }
        >
          {Array.from({ length: cards }, (_, index) => (
            <GlassCardDemo
              key={index}
              mode={mode}
              multi={multi}
              snapshot={snapshot}
              stageRef={stageRef}
              capturing={capturing}
              onFirstHover={() => setFirstHovered(true)}
              onDraw={handleDraw}
            />
          ))}
        </div>
      </section>

      {mode === 'off' && (
        <p className="mt-3 text-[12px] text-white/40">
          当前是 CSS 玻璃对照组：只用 backdrop-blur 与半透明填充，没有边缘位移。
        </p>
      )}

      {mode === 'hover' && (
        <p className="mt-3 text-[12px] text-white/40">
          悬停卡片触发折射；勾选「空闲预采样」会在打开页面约 1 秒后先截好图，悬停零延迟。
          取消勾选再点「清除缓存」，可以体验第一次悬停时的采样停顿。
        </p>
      )}

      <section className="mt-10 grid gap-4 text-[13px] leading-relaxed text-white/50 sm:grid-cols-2">
        <p>
          <span className="text-white/80">实现方式：</span>
          html2canvas 把舞台区域截成纹理，WebGL 片元着色器逐像素计算圆角 SDF，
          在边缘按法线方向偏移采样坐标，再叠高斯模糊与轻微染色。
        </p>
        <p>
          <span className="text-white/80">代价：</span>
          截图是一次性开销（含字体与渐变），之后每张卡只需一次 draw。卡片不随滚动重绘，
          因此静态页面里几乎没有持续开销；真正的成本在截图和每张卡的 49 次纹理采样。
        </p>
      </section>
    </main>
  )
}
