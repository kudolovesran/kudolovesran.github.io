import {
  AnimatePresence,
  LayoutGroup,
  Reorder,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

type DemoCardProps = {
  index: string
  title: string
  hint: string
  children: ReactNode
  className?: string
}

function DemoCard({ index, title, hint, children, className }: DemoCardProps) {
  return (
    <Card className={cn('relative overflow-hidden', className)}>
      <div className="flex items-baseline justify-between gap-3 border-b border-line px-5 py-3">
        <div>
          <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
          <p className="mt-0.5 font-mono text-[10px] text-ink-3">{hint}</p>
        </div>
        <span className="font-mono text-[9px] tracking-[0.18em] text-ink-3 uppercase">
          {index}
        </span>
      </div>
      <div className="p-5">{children}</div>
    </Card>
  )
}

const TABS = [
  {
    id: 'layout',
    label: 'Layout',
    body: 'layoutId 让下划线在标签之间滑动，内容用 AnimatePresence 做进出场。',
  },
  {
    id: 'spring',
    label: 'Spring',
    body: '弹簧参数控制回弹：stiffness 越大越快，damping 越小越弹。',
  },
  {
    id: 'scroll',
    label: 'Scroll',
    body: '滚动进度可以驱动透明度、位移和进度条，全部走合成层。',
  },
]

function LayoutTabsDemo() {
  const [active, setActive] = useState(TABS[0]!.id)
  const reduce = useReducedMotion()
  const current = TABS.find((tab) => tab.id === active) ?? TABS[0]!

  return (
    <div>
      <div className="relative flex gap-1 border-b border-line">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={cn(
              'relative px-3 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors',
              active === tab.id ? 'text-brand' : 'text-ink-3 hover:text-ink',
            )}
          >
            {tab.label}
            {active === tab.id && (
              <motion.span
                layoutId="motion-lab-tab"
                className="absolute inset-x-2 -bottom-px h-0.5 bg-brand"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 34 }
                }
              />
            )}
          </button>
        ))}
      </div>

      <div className="relative mt-4 min-h-20 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="text-[13px] leading-relaxed text-ink-2"
          >
            {current.body}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}

const INITIAL_TAGS = [
  { id: 1, label: 'AI 工作流' },
  { id: 2, label: '流程自动化' },
  { id: 3, label: '客户体验' },
]

function PresenceListDemo() {
  const [items, setItems] = useState(INITIAL_TAGS)
  const reduce = useReducedMotion()

  const add = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), label: `新条目 ${prev.length + 1}` },
    ])
  }

  const remove = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <LayoutGroup>
      <div className="flex flex-wrap items-center gap-2">
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.button
              key={item.id}
              layout
              type="button"
              onClick={() => remove(item.id)}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: reduce ? 0 : 0.18 }}
              className="chip hover:border-brand hover:text-brand"
            >
              {item.label}
              <span className="ml-1.5 text-ink-3">×</span>
            </motion.button>
          ))}
        </AnimatePresence>

        <Button size="sm" variant="outline" onClick={add}>
          + 添加
        </Button>
      </div>
      <p className="mt-3 font-mono text-[10px] text-ink-3">
        点击标签移除，点右侧按钮新增
      </p>
    </LayoutGroup>
  )
}

const INITIAL_ORDER = [
  { id: 'a', label: '内容整理' },
  { id: 'b', label: '要点提取' },
  { id: 'c', label: '草稿生成' },
  { id: 'd', label: '台账回写' },
]

function ReorderDemo() {
  const [order, setOrder] = useState(INITIAL_ORDER)

  return (
    <Reorder.Group
      axis="y"
      values={order}
      onReorder={setOrder}
      className="space-y-2"
    >
      {order.map((item) => (
        <Reorder.Item
          key={item.id}
          value={item}
          className="flex cursor-grab items-center gap-2.5 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink-2 active:cursor-grabbing"
        >
          <span className="font-mono text-[11px] text-ink-3">⠿</span>
          <span>{item.label}</span>
        </Reorder.Item>
      ))}
    </Reorder.Group>
  )
}

function DragDemo() {
  const constraints = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={constraints}
      className="relative h-44 overflow-hidden rounded-xl border border-line bg-soft/50"
    >
      <span className="pointer-events-none absolute inset-4 rounded-lg border border-dashed border-line" />
      <motion.div
        drag
        dragConstraints={constraints}
        dragElastic={0.18}
        whileDrag={{ scale: 1.04 }}
        className="absolute top-6 left-6 cursor-grab rounded-xl border border-line bg-surface px-4 py-2 text-sm shadow-sm active:cursor-grabbing"
      >
        拖动我
      </motion.div>
    </div>
  )
}

function ScrollDemo() {
  const target = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target,
    offset: ['start end', 'end start'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const y = useTransform(scrollYProgress, [0, 1], [0, 24])

  return (
    <div
      ref={target}
      className="relative h-44 overflow-hidden rounded-xl border border-line bg-surface p-4"
    >
      <div className="h-1 w-full overflow-hidden rounded-full bg-soft">
        <motion.div
          style={{ scaleX: progress }}
          className="h-full origin-left bg-brand"
        />
      </div>

      <motion.div style={{ y }} className="mt-6">
        <p className="text-[13px] leading-relaxed text-ink-2">
          滚动页面时，这条进度条和下面的方块会跟随滚动进度变化。
        </p>
        <div className="mt-3 flex gap-2">
          <span className="size-6 rounded-md bg-brand-soft" />
          <span className="size-6 rounded-md border border-line" />
          <span className="size-6 rounded-md bg-soft" />
        </div>
      </motion.div>
    </div>
  )
}

function InteractionDemo() {
  const [on, setOn] = useState(true)
  const reduce = useReducedMotion()

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
          <Button>Hover / Tap</Button>
        </motion.div>
        <motion.div whileHover={{ rotate: 2 }} whileTap={{ scale: 0.95 }}>
          <Button variant="outline">轻微旋转</Button>
        </motion.div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          onClick={() => setOn((value) => !value)}
          className={cn(
            'flex h-8 w-14 items-center rounded-full border p-1 transition-colors',
            on ? 'border-brand bg-brand-soft' : 'border-line bg-soft',
          )}
        >
          <motion.span
            animate={{ x: on ? 24 : 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: 'spring', stiffness: 500, damping: 32 }
            }
            className={cn(
              'size-6 rounded-full shadow-sm',
              on ? 'bg-brand' : 'bg-surface',
            )}
          />
        </button>
        <span className="font-mono text-[10px] tracking-[0.12em] text-ink-3 uppercase">
          {on ? 'On' : 'Off'}
        </span>
      </div>
    </div>
  )
}

export function MotionLab() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoCard index="01" title="Layout Tabs" hint="layoutId / AnimatePresence">
        <LayoutTabsDemo />
      </DemoCard>

      <DemoCard index="02" title="Presence List" hint="AnimatePresence / layout">
        <PresenceListDemo />
      </DemoCard>

      <DemoCard index="03" title="Reorder" hint="Reorder.Group">
        <ReorderDemo />
      </DemoCard>

      <DemoCard index="04" title="Drag" hint="drag / dragConstraints">
        <DragDemo />
      </DemoCard>

      <DemoCard index="05" title="Scroll Linked" hint="useScroll / useTransform">
        <ScrollDemo />
      </DemoCard>

      <DemoCard index="06" title="Hover & Tap" hint="whileHover / whileTap / spring">
        <InteractionDemo />
      </DemoCard>
    </div>
  )
}
