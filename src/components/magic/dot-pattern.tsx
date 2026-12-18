import { useId } from 'react'
import { cn } from '../../lib/cn'

type DotPatternProps = {
  className?: string
  width?: number
  height?: number
  cx?: number
  cy?: number
  cr?: number
}

/**
 * Magic UI 的点阵背景，颜色走 currentColor，跟随主题。
 */
export function DotPattern({
  className,
  width = 22,
  height = 22,
  cx = 1,
  cy = 1,
  cr = 1,
}: DotPatternProps) {
  const id = useId()

  return (
    <svg
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full',
        className,
      )}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
        >
          <circle cx={cx} cy={cy} r={cr} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
