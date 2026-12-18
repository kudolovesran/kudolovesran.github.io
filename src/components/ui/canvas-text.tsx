import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'

interface CanvasTextProps {
  text: string
  className?: string
  backgroundClassName?: string
  /** 传入 2 个以上颜色时，文字底色改为横向线性渐变（用于保留品牌渐变字） */
  fillColors?: string[]
  colors?: string[]
  animationDuration?: number
  lineWidth?: number
  lineGap?: number
  curveIntensity?: number
  overlay?: boolean
}

const DEFAULT_COLORS = [
  '#ff6b6b',
  '#4ecdc4',
  '#45b7d1',
  '#96ceb4',
  '#ffeaa7',
  '#dfe6e9',
]

function resolveColor(color: string): string {
  if (color.startsWith('var(')) {
    const varName = color.slice(4, -1).trim()
    const resolved = getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim()
    return resolved || color
  }
  return color
}

/**
 * 用 canvas 画流动的彩色曲线，再以文字为蒙版裁切。
 * 排版尺寸来自隐藏的文本节点，所以字号、字重、字体都跟随父级。
 */
export function CanvasText({
  text,
  className = '',
  backgroundClassName = 'bg-white dark:bg-neutral-950',
  fillColors,
  colors = DEFAULT_COLORS,
  animationDuration = 5,
  lineWidth = 1.5,
  lineGap = 10,
  curveIntensity = 60,
  overlay = false,
}: CanvasTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const bgRef = useRef<HTMLSpanElement>(null)
  const animationRef = useRef<number>(0)
  const [bgColor, setBgColor] = useState('#0a0a0a')
  const [resolvedColors, setResolvedColors] = useState<string[]>([])
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [font, setFont] = useState('')

  const updateColors = useCallback(() => {
    if (bgRef.current) {
      const computed = window.getComputedStyle(bgRef.current)
      setBgColor(computed.backgroundColor)
    }
    const next = colors.map(resolveColor)
    setResolvedColors((prev) =>
      prev.length === next.length && prev.every((color, i) => color === next[i])
        ? prev
        : next,
    )
  }, [colors])

  useEffect(() => {
    updateColors()

    const observer = new MutationObserver(updateColors)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => observer.disconnect()
  }, [updateColors])

  useEffect(() => {
    const textEl = textRef.current
    if (!textEl) return

    const updateDimensions = () => {
      const rect = textEl.getBoundingClientRect()
      const computed = window.getComputedStyle(textEl)
      setDimensions({
        width: Math.ceil(rect.width) || 400,
        height: Math.ceil(rect.height) || 200,
      })
      setFont(`${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`)
    }

    updateDimensions()

    const resizeObserver = new ResizeObserver(updateDimensions)
    resizeObserver.observe(textEl)

    return () => resizeObserver.disconnect()
  }, [text, className])

  useEffect(() => {
    const canvas = canvasRef.current
    if (
      !canvas ||
      resolvedColors.length === 0 ||
      dimensions.width === 0 ||
      !font
    )
      return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const { width, height } = dimensions
    const dpr = window.devicePixelRatio || 1

    canvas.width = width * dpr
    canvas.height = height * dpr

    ctx.font = font
    const metrics = ctx.measureText(text)
    const ascent = metrics.actualBoundingBoxAscent
    const descent = metrics.actualBoundingBoxDescent
    const baselineY = (height + ascent - descent) / 2

    const numLines = Math.floor(height / lineGap) + 10
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const draw = (elapsed: number) => {
      const phase = (elapsed / animationDuration) * Math.PI * 2

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      ctx.globalCompositeOperation = 'source-over'
      ctx.font = font
      ctx.textBaseline = 'alphabetic'
      ctx.textAlign = 'left'
      ctx.fillStyle = '#000'
      ctx.fillText(text, 0, baselineY)

      ctx.globalCompositeOperation = 'source-in'
      if (fillColors && fillColors.length > 1) {
        const gradient = ctx.createLinearGradient(0, 0, width, 0)
        fillColors.forEach((color, i) => {
          gradient.addColorStop(i / (fillColors.length - 1), color)
        })
        ctx.fillStyle = gradient
      } else {
        ctx.fillStyle = bgColor
      }
      ctx.fillRect(0, 0, width, height)

      ctx.globalCompositeOperation = 'source-atop'
      for (let i = 0; i < numLines; i++) {
        const y = i * lineGap
        const curve1 = Math.sin(phase) * curveIntensity
        const curve2 = Math.sin(phase + 0.5) * curveIntensity * 0.6

        ctx.strokeStyle = resolvedColors[i % resolvedColors.length]
        ctx.lineWidth = lineWidth

        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.bezierCurveTo(
          width * 0.33,
          y + curve1,
          width * 0.66,
          y + curve2,
          width,
          y,
        )
        ctx.stroke()
      }
    }

    if (reduceMotion) {
      draw(0)
      return
    }

    let elapsed = 0
    let startedAt = performance.now()
    let visible = true

    const animate = (currentTime: number) => {
      elapsed = (currentTime - startedAt) / 1000
      draw(elapsed)
      animationRef.current = requestAnimationFrame(animate)
    }

    // 首屏滚出视口后暂停，省掉无意义的逐帧绘制
    const intersection = new IntersectionObserver(([entry]) => {
      const nextVisible = entry.isIntersecting
      if (nextVisible === visible) return
      visible = nextVisible

      if (visible) {
        startedAt = performance.now() - elapsed * 1000
        animationRef.current = requestAnimationFrame(animate)
      } else {
        cancelAnimationFrame(animationRef.current)
      }
    })
    intersection.observe(canvas)

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationRef.current)
      intersection.disconnect()
    }
  }, [
    text,
    font,
    bgColor,
    fillColors,
    resolvedColors,
    animationDuration,
    lineWidth,
    lineGap,
    curveIntensity,
    dimensions,
  ])

  return (
    <span
      className={cn(
        'relative inline-block',
        overlay && 'absolute inset-0',
        className,
      )}
    >
      <span
        ref={bgRef}
        className={cn(
          'pointer-events-none absolute h-0 w-0 opacity-0',
          backgroundClassName,
        )}
        aria-hidden="true"
      />
      <span ref={textRef} className="invisible inline-block" aria-hidden="true">
        {text}
      </span>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute top-0 left-0"
        style={{
          width: dimensions.width || 'auto',
          height: dimensions.height || 'auto',
        }}
        aria-label={text}
        role="img"
      />
    </span>
  )
}
