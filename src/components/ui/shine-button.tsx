import { Slot } from '@radix-ui/react-slot'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type ShineButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean
}

/**
 * 参考 Uiverse 的“高光扫过 + 轻微上浮”按钮，颜色全部走主题变量。
 */
export function ShineButton({
  className,
  asChild = false,
  ...props
}: ShineButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return <Comp className={cn('btn-shine', className)} {...props} />
}
