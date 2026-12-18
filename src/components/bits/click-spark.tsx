import { useEffect, useRef } from 'react'

type Spark = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

/**
 * 点击时在指针位置迸出几颗小火花。
 * 触摸设备与“减少动态效果”下自动禁用，且只在有火花时才跑 rAF。
 */
export function ClickSpark() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const sparks: Spark[] = []
    let frame = 0

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const brandColor = () =>
      getComputedStyle(document.documentElement)
        .getPropertyValue('--c-brand')
        .trim() || '#f0851f'

    const draw = () => {
      frame = 0
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      const color = brandColor()

      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        const spark = sparks[index]!
        spark.x += spark.vx
        spark.y += spark.vy
        spark.vy += 0.12
        spark.life -= 0.025

        if (spark.life <= 0) {
          sparks.splice(index, 1)
          continue
        }

        ctx.globalAlpha = Math.max(spark.life, 0)
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(spark.x, spark.y, 1.8, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1

      if (sparks.length > 0) {
        frame = window.requestAnimationFrame(draw)
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      }
    }

    const onClick = (event: MouseEvent) => {
      const count = 6
      for (let index = 0; index < count; index += 1) {
        const angle = (Math.PI * 2 * index) / count + Math.random() * 0.5
        const speed = 0.8 + Math.random() * 1.4
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          life: 1,
        })
      }
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('click', onClick)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', onClick)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="no-print pointer-events-none fixed inset-0 z-[70]"
    />
  )
}
