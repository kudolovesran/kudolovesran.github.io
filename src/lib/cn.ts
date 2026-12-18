import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * 合并条件类名，并让后写的 Tailwind 类覆盖冲突项。
 * shadcn/ui 组件与业务组件共用这一个入口。
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
