import { queryOptions } from '@tanstack/react-query'
import { resume } from '../data/resume'
import type { Resume } from '../data/resume'

/**
 * 目前数据是本地静态模块，零网络请求。
 * 换成真实接口时，只需把这里改成 fetch('/api/resume')，
 * 页面与路由层不用动。
 */
async function fetchResume(): Promise<Resume> {
  return resume
}

export const resumeQueryOptions = queryOptions({
  queryKey: ['resume'],
  queryFn: fetchResume,
  staleTime: Number.POSITIVE_INFINITY,
})
