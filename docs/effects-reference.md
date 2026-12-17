# 静态简历网站「特定效果」参考清单

> 面向本仓库（React + Vite + Tailwind v4，纯静态部署）。
> 标记：✅ 已实现 · ⬜ 未实现 · ⚠️ 慎用

## 0. 先定三条原则

1. **效果是为「读完」服务的**：简历的第一目标是 30 秒内让人看清你是谁、做过什么，动效只负责引导视线，不负责炫技。
2. **只动 `transform` 和 `opacity`**：这两个属性走合成层，不触发重排；宽高、`top/left`、`box-shadow` 的连续动画容易掉帧。
3. **默认可见，JS 只做增强**：内容不能靠动画才出现，否则脚本失败 / 爬虫 / 打印都会丢内容。滚动揭示的正确写法是「初始就渲染，JS 检测到支持后再加 `data-reveal`」。

性能预算参考：首屏 JS < 120KB gzip、LCP < 2.5s、CLS < 0.05、60fps（中端手机）。

---

## 1. 首屏 / 品牌感（性价比最高）

| 效果 | 作用 | 实现要点 | 现状 |
| --- | --- | --- | --- |
| 渐变氛围光 aurora | 让纯白/纯黑背景不空 | 2 个 `radial-gradient` + `pointer-events:none`，跟随主题色变量 | ✅ |
| 点阵网格 dotgrid | 增加「工程感」 | `radial-gradient` 1px 点 + `mask-image` 顶部淡出 | ✅ |
| 名字渐变流光 sheen | 视觉锚点，一眼记住 | `background-clip:text` + `background-position` 10s 循环 | ✅ |
| 错峰入场 rise | 建立阅读顺序 | 同一动画 40/90/140/190ms 延迟，`cubic-bezier(.22,1,.36,1)` | ✅ |
| 在职状态脉冲点 | 传递「可联系」 | 6px 圆点 + `::after` ping 2.4s | ✅ |
| 头像/首字母块轻微视差 | 增加层次 | `mousemove` 映射到 `translate3d(±6px)`，`requestAnimationFrame` 节流 | ⬜ |
| 首屏头像 3D tilt | 卡片有实体感 | 指针位置 → `rotateX/rotateY` ≤ 6°，必须 `perspective` + 复位过渡 | ⚠️ |

**视差示例（幅度要小）**

```ts
const el = heroRef.current
let raf = 0
function onMove(e: PointerEvent) {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const x = (e.clientX / innerWidth - 0.5) * 12
    const y = (e.clientY / innerHeight - 0.5) * 12
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
  })
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('pointermove', onMove, { passive: true })
}
```

---

## 2. 滚动叙事

| 效果 | 作用 | 实现要点 | 现状 |
| --- | --- | --- | --- |
| 顶部滚动进度条 | 长页面有「还剩多少」 | `scrollY / (scrollHeight - innerHeight)`，rAF 节流 | ✅ |
| 区块进入揭示 reveal | 逐段给注意力 | `IntersectionObserver` + `threshold .15`，进入后 `unobserve` | ⬜ |
| 时间轴线条生长 | 工作经历「一路走来」 | 线 `scaleY` 由 0→1，`transform-origin: top`，按滚动进度算 | ⬜ |
| 数字 count-up | 让「3 年 / 12 个项目」被记住 | 进入视口后 rAF 递增到目标值，`tabular-nums` 防抖动 | ⬜ |
| 章节标题 sticky | 长列表不迷失 | `position: sticky; top: nav-h`，仅桌面端启用 | ⬜ |
| 回到顶部按钮 | 长页兜底 | 滚动 > 600px 淡入，`scrollTo({behavior:'smooth'})` | ⬜ |
| 整页视差 / 横向滚动 | 视觉冲击 | 简历场景收益低、易晕、伤性能 | ⚠️ |

**reveal 的稳妥写法**

```css
[data-reveal] {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity .55s cubic-bezier(.22,1,.36,1), transform .55s cubic-bezier(.22,1,.36,1);
  transition-delay: var(--d, 0ms);
}
[data-reveal].is-in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) {
  [data-reveal] { opacity: 1; transform: none; transition: none; }
}
```

```ts
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue
    e.target.classList.add('is-in')
    io.unobserve(e.target)
  }
}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
  el.style.setProperty('--d', `${(el.dataset.delay ?? 0)}ms`)
  io.observe(el)
})
```

---

## 3. 导航与检索

| 效果 | 作用 | 实现要点 | 现状 |
| --- | --- | --- | --- |
| 滑动下划线 marker | 当前页清晰且不闪烁 | 测量 `offsetLeft/offsetWidth`，`transition: left/width 320ms` | ✅ |
| 毛玻璃固定 header | 滚动时保持上下文 | `bg-canvas/85 + backdrop-blur-xl`；注意 Safari 需 `-webkit-` | ✅ |
| `Ctrl/⌘K` 命令面板 | 简历也能「专业工具感」 | 全局快捷键 + 模糊匹配 + 方向键 + Esc 关闭 | ✅ |
| 移动端菜单错峰展开 | 有节奏 | 每项 28ms 延迟，高度由内容撑开 | ✅ |
| 锚点 scrollspy | 单页长滚动时高亮章节 | `IntersectionObserver` 取可视比例最高者 | ⬜ |
| 主题 × 强调色切换 | 个性化 + 展示前端能力 | `data-accent` + `.dark`，`localStorage` + `prefers-color-scheme` | ✅ |
| 主题切换 View Transition | 圆形扩散切换 | `document.startViewTransition` 渐进增强，不支持则直接切 | ⚠️ |

---

## 4. 卡片与微观交互（决定「精致感」）

| 效果 | 作用 | 实现要点 | 现状 |
| --- | --- | --- | --- |
| 卡片 hover 上浮 + 品牌色阴影 | 可点击暗示 | `translateY(-4px)` + `shadow(-26px 品牌色)`，200ms | ✅ |
| 聚光灯跟随 spotlight | 卡片「活」起来 | `mousemove` 写 `--mx/--my`，`radial-gradient` 叠加，只在 hover 时监听 | ⬜ |
| 链接下划线扫过 | 细节质感 | `background-size: 0% 1px → 100% 1px`，`transition: background-size` | ⬜ |
| 标签 chip hover 提亮 | 技能区可探索 | `border-brand/50 + text-brand`，**不加位移**避免抖动 | ⬜ |
| 复制邮箱成功反馈 | 操作闭环 | 图标 Check 替换 + 「已复制」1.6s 后还原 | ✅ |
| 电话号码点击揭示 | 防爬虫 | 点击后 `tel:` 链接替换文本 | ✅ |
| 卡片 3D tilt | 强互动 | ≤6°，移动端关闭，`prefers-reduced-motion` 关闭 | ⚠️ |
| 自定义光标 / 拖尾 | 个性 | 可用性差、移动端无意义 | ⚠️ |

**spotlight 核心 CSS**

```css
.spot {
  position: relative;
  overflow: hidden;
}
.spot::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity .25s;
  background: radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%),
              color-mix(in oklab, var(--c-brand) 14%, transparent), transparent 65%);
}
.spot:hover::before { opacity: 1; }
```

---

## 5. 排版与信息可视化

| 效果 | 作用 | 备注 | 现状 |
| --- | --- | --- | --- |
| 等宽字体小标签 / 编号 | 工程审美、对齐稳定 | `font-mono text-[11px] tracking-[.14em]` | ✅ |
| 章节编号 `01 / 02` | 强化结构 | 配合 sticky 标题更好 | 部分 |
| 项目缩略图 hover 缓慢放大 | 作品集感 | `scale(1.04)` 600ms，`overflow:hidden` | ⬜ |
| 技能进度条 | 直观 | 百分比主观、易被质疑；建议改用分组标签 | ⚠️ |
| 关键词云 | 快速扫读 | 字号差异要有语义，不要纯随机 | ⚠️ |
| A4 打印样式 | HR 要 PDF | `@page` + 隐藏导航/氛围层 + 链接展开 URL | ✅ |

---

## 6. 「看起来高级」但简历里不建议的

- **打字机循环**：只适合首屏 tagline 播放一次；无限循环会持续抢注意力。
- **粒子 / canvas 星空**：CPU 常驻，和「静态站」定位冲突。
- **全屏加载动画**：静态站 1 秒内就能出内容，遮罩只会让 LCP 变差。
- **Lenis / Locomotive 平滑滚动**：劫持滚轮，触控板用户体感差；CSS `scroll-behavior: smooth` 足够。
- **入场时隐藏全部内容**：首屏白屏、SEO 与打印风险。
- **滚动触发的横向翻转**：信息密度高的简历会被切碎。

---

## 7. 无障碍与性能底线（必须）

- ✅ `prefers-reduced-motion` 全局降级（本项目已做，新效果要同步加）。
- ✅ 键盘焦点 `:focus-visible` 可见，命令面板可全键盘操作。
- ⬜ 装饰层统一 `aria-hidden`，动效不改变 DOM 阅读顺序。
- ⬜ 移动端不绑定 `mousemove`（用 `matchMedia('(hover: hover)')` 判断）。
- ⬜ 所有 `scroll` / `pointermove` 监听 `{ passive: true }` + rAF 合帧。
- ⬜ 动画元素加 `will-change` 仅在动画期间，结束后移除。
- ⬜ 图片 `loading="lazy"` + 明确宽高比，避免 CLS。

---

## 8. 风格参考方向（按「克制程度」排序）

1. **Brittany Chiang 式**（brittanychiang.com）：暗色、滚动高亮导航、极轻位移 —— 最适合工程师简历。
2. **Rauno / Paco 式**（rauno.me、paco.me）：几乎无动画，靠排版、间距、1px 线条和 hover 细节取胜。
3. **Emil Kowalski 式**（emilkowalski.com）：只做 150–250ms 的微交互，弹簧感来自缓动曲线而非时长。
4. **Magic Portfolio 式**（Once UI 开源模板）：大图 + 滚动揭示，适合设计/产品岗，但需要真作品图。
5. **传统 A4 单页**（FlowCV / Novoresume 模板）：零动效，打印优先 —— 投递大厂时反而最稳。

建议：**主体学 1，细节学 3，永远保留 5 作为 PDF 出口**（本项目 `/print` 已具备）。

---

## 9. 落地优先级（本项目可直接照做）

| 顺序 | 效果 | 预估工作量 | 收益 |
| --- | --- | --- | --- |
| P0 | 区块 scroll reveal（带 stagger） | 1 个 hook + 少量 class | 高 |
| P0 | 数字 count-up（年限 / 项目数 / 技能数） | 1 个组件 | 高 |
| P1 | 经历时间轴线条生长 | CSS + IO | 中高 |
| P1 | 项目卡片 spotlight | 1 个事件处理 | 中 |
| P1 | 回到顶部 + 章节 scrollspy | 小 | 中 |
| P2 | 首屏头像轻微视差 | 小 | 中 |
| P2 | View Transition 主题切换 | 中 | 低（炫技） |
| — | 打字机 / 粒子 / 自定义光标 | — | 不建议 |

## 10. 验收清单

- [ ] 断网 / 关闭 JS 时，正文仍完整可读
- [ ] 系统开启「减少动态效果」后，无位移、无循环动画
- [ ] 键盘 Tab 能走完全站，焦点环不被裁切
- [ ] 中端手机滚动稳定 60fps（DevTools Performance 无 long task > 50ms）
- [ ] 打印预览为干净一页 A4，无导航、无氛围层
- [ ] Lighthouse：Performance ≥ 90、Accessibility ≥ 95
- [ ] 每个动效都有「为什么存在」的一句话理由

---

配套可视化演示：`effects-lab.html`（浏览器直接打开，可切换明暗 / 强调色 / 减弱动效）。
