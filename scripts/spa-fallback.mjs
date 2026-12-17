import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * GitHub Pages 没有 SPA 重写规则。
 * 把 index.html 复制成 404.html，深链接被访问时
 * 仍会启动应用，由前端路由接管。
 */
const source = resolve('dist/index.html')
const target = resolve('dist/404.html')

if (!existsSync(source)) {
  console.error('找不到 dist/index.html，请先运行 npm run build')
  process.exit(1)
}

copyFileSync(source, target)
console.log('已生成 SPA 回退页：dist/404.html')
