import { createFileRoute, redirect } from '@tanstack/react-router'

/**
 * 旧的成果详情地址：/projects/:slug
 * 统一迁移到 /work/:slug，保留这个路由只为兼容历史链接。
 */
export const Route = createFileRoute('/projects/$slug')({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: '/work/$slug',
      params: { slug: params.slug },
      replace: true,
    })
  },
})
