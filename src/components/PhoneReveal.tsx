import { useState } from 'react'
import { cn } from '../lib/cn'

/**
 * 公开页面上不直接渲染手机号，点击后才显示，
 * 降低被爬虫批量抓取的概率。
 */
export function PhoneReveal({
  phone,
  className,
}: {
  phone: string
  className?: string
}) {
  const [shown, setShown] = useState(false)

  if (shown) {
    return (
      <a
        href={`tel:${phone.replace(/\s+/g, '')}`}
        className={cn('transition hover:underline hover:underline-offset-4', className)}
      >
        {phone}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setShown(true)}
      aria-label="显示手机号"
      className={cn(
        'underline decoration-dotted underline-offset-4 transition hover:text-ink',
        className,
      )}
    >
      点击显示手机号
    </button>
  )
}
