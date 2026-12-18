import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type BlurFadeProps = {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  y?: number
}

/**
 * Magic UI 风格的入场：淡入 + 轻微上移 + 去模糊。
 * 只触发一次，且尊重系统的减少动态效果设置。
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.45,
  y = 8,
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y, filter: 'blur(6px)' }
      }
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
