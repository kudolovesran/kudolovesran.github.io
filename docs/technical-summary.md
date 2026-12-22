# 个人简历网站 · 技术总结

> 记录截至目前的构建过程、设计决策、组件应用与工程化处理。
> 站点：https://kudolovesran.github.io
> 仓库：`kudolovesran/kudolovesran.github.io`

---

## 1. 技术栈与页面结构

| 层 | 选型 |
| --- | --- |
| 框架 | React 19 + TypeScript |
| 路由 | TanStack Router（文件式路由） |
| 构建 | Vite |
| 样式 | Tailwind CSS v4 + 自定义 CSS 变量 |
| 动效 | Motion（`motion/react`）+ CSS 过渡 |
| 基础组件 | shadcn/ui 风格（Radix Slot / Dialog / DropdownMenu） |
| 截图采样 | html2canvas-pro（仅 `/glass-lab` 与经历页悬停折射按需加载） |
| 部署 | GitHub Actions → GitHub Pages（SPA 404 回退） |

**路由**

```
/            首页（Hero + Marquee）
/about       关于
/experience  经历
/work        成果列表
/work/$slug  成果详情
/skills      专长
/education   教育
/contact     联系
/print       A4 打印 / PDF 导出
/glass-lab   WebGL 液态玻璃试验页（未加入导航）
/motion-lab  早期动效试验页（未加入导航）
```

---

## 2. 视觉系统

### 2.1 深色 Token

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--c-bg` | `#08080b` | 页面底色 |
| `--c-surface` | `#0d0d12` | 卡片底色 |
| `--c-line` | `#24242c` | 分割线 / 网格 |
| `--c-ink` | `#f4f4f5` | 主文字 |
| `--c-ink-2` | `#a8a8b3` | 次级文字 |
| `--c-ink-3` | `#6b6b76` | 辅助文字 |
| `--c-brand` | `#7c3aed`（暮紫，固定） | 强调色 |

站点固定深色，`.dark` 在 `theme.ts` 中强制添加；配色选择器已移除，`data-accent` 固定为 `violet`。

### 2.2 字体

| 角色 | 字体 | 文件 | 用在哪 |
| --- | --- | --- | --- |
| 标题 | 得意黑 Smiley Sans | `public/fonts/SmileySans-subset.woff2`（约 106 KB） | 首屏 H1、页面 H1、落地页 H2、成果详情 H1、经历封面岗位名 |
| 正文 | MiSans（可变字重） | `public/fonts/MiSans-subset.woff2`（约 265 KB） | 正文、卡片、公司名、导航、按钮 |
| 标签 | 系统等宽 | — | 编号、英文小标签、时间、`No.4` |

- 两套中文字体都按**全站字符集**子集化，避免数据里新增的字回退成系统字体。
- `scripts/subset-fonts.py` 扫描 `src/**` 与 `index.html`，生成 `scripts/font-charset.txt` 并输出 woff2。
- 字体 URL 使用 `?v=5` 做缓存击穿，改文案后重跑脚本并递增版本。
- 排版约定：`.font-display` 固定 400 字重、`letter-spacing: 0.01em`，标题行高 `1.02–1.06`。

### 2.3 背景

- 子页：`.site-backdrop` 固定层，紫 / 品牌色 / 粉 / 青四团径向光晕，向下融入黑色。
- 全局：`CursorGrid`（WebGL2）铺在光晕之下、内容之上，60px 单元格。
  - 基础网格 `gridOpacity 0.05`，线色 `#9a9aa5`，最大点亮透明度 0.38；
  - 指针移动点亮附近网格，300ms 停留 + 700ms 渐隐；
  - 点击产生一圈扩散波纹；
  - 入场从中心展开；
  - 空闲停止 rAF，`prefers-reduced-motion` 关闭入场与脉冲；
  - 打印时隐藏。
- 网格在经历页玻璃卡下方会被 `backdrop-filter` 高斯模糊，不会出现锐利线条。

---

## 3. 全局布局

`src/routes/__root.tsx`

```
RootLayout
├── HeadContent
├── CursorGrid（固定，z-index: -1）
├── SiteBackdrop（非首页，固定渐变，z-index: -1）
├── ScrollToTop
├── SiteNav（固定顶部）
├── main → PageFade → Outlet
├── SiteFooter
└── CommandPalette
```

- `PageFade`：路由切换 280ms 透明度淡入，不改 `transform`，避免 fixed 导航抖动。
- `SiteNav`：品牌 / 首页玻璃图标 + 居中偏左的玻璃胶囊导航 + 右侧搜索、下载 PDF、移动端菜单。
- `SiteFooter`：版权、技术栈、提示行。

---

## 4. UI 组件应用案例

### 4.1 全局组件

| 组件 | 文件 | 应用位置 | 效果 / 说明 |
| --- | --- | --- | --- |
| `CursorGrid` | `components/CursorGrid.tsx` | 全站固定背景 | WebGL2 交互网格；指针轨迹点亮、点击波纹、中心展开入场；状态纹理 R8，仅交互时逐帧 |
| `SiteNav` | `components/SiteNav.tsx` | 全站顶部 | 玻璃胶囊导航；当前页橙色下划线用 `translate3d` 滑动；Home 玻璃方块 Logo；移动端抽屉 |
| `SiteFooter` | `routes/__root.tsx` | 全站底部 | 极简信息栏 |
| `PageFade` | `routes/__root.tsx` | 路由内容 | 页面切换淡入 |
| `SiteBackdrop` | `routes/__root.tsx` + `.site-backdrop` | 除首页外所有页面 | 固定渐变光晕；网格由 CursorGrid 提供 |
| `CommandPalette` | `components/CommandPalette.tsx` | 全站 | ⌘/Ctrl + K 打开；页面跳转、成果跳转、打印；底部操作提示；已移除“在线简历”与配色项 |
| `ScrollProgress` | `components/ScrollProgress.tsx` | 导航底部 | 顶部阅读进度线 |
| `ThemeMenu` | ~~`components/ThemeMenu.tsx`~~ | 已删除 | 曾用于切换 7 套强调色；现固定暮紫 |

### 4.2 首页

| 组件 / 区块 | 文件 | 应用 | 效果 |
| --- | --- | --- | --- |
| `LandingPage` | `components/landing/LandingPage.tsx` | `/` | Hero + 工作流面板 + 跑马灯；已移除关于/经历/能力/教育/联系区块 |
| `CanvasText` | `components/ui/canvas-text.tsx` | 首屏第二行 | Canvas 逐帧绘制彩色曲线，以文字为蒙版；保留橙→粉→紫→青品牌渐变；离屏暂停、reduced-motion 静态 |
| `WorkflowPanel` | `LandingPage.tsx` | 首屏右侧 | 玻璃工作流卡片 + 进度条 + 橙色/紫色光晕 |
| `Marquee` | `LandingPage.tsx` | 首屏底部 | 技能关键词循环滚动 |
| `HomeIcon` | `components/Icons.tsx` | 导航 Logo | 玻璃方块内的白色小屋，替代原“祁”字 |

### 4.3 子页公共

| 组件 | 文件 | 应用 | 效果 |
| --- | --- | --- | --- |
| `PageShell` | `components/PageShell.tsx` | 关于/经历/成果/专长/教育/联系 | 标题区、编号、说明、分隔线、右侧索引、上一页/下一页 |
| `PageIcon` | `components/PageIcon.tsx` | 六个子页标题 | 线性图标 `pathLength` 描边绘制；悬停微动 |
| `PageNav` | `components/PageNav.tsx` | 子页右侧 | 粘性 INDEX 导航 + 回到顶部 |
| `BlurFade` | `components/magic/blur-fade.tsx` | 子页内容 | 模糊 + 上移入场 |

### 4.4 关于页

| 组件 / 类 | 应用 | 效果 |
| --- | --- | --- |
| `AboutBody` | 两段自我介绍 + 信息卡 | 信息卡：坐标 / 年龄 / 学历 / 英语 |
| `.trait-card.glass-panel` | 三张自我评价卡（干练 / 好学 / 敏锐） | 导航同款玻璃材质；悬停上浮、边框变亮、光带扫过、标签下划线展开；不透明底避免网格透出 |

### 4.5 经历页

| 组件 / 类 | 应用 | 效果 |
| --- | --- | --- |
| `ExperienceList` | 四段经历 | 时间轴 + 卡片 + 标签 |
| `.timeline-rail` / `.timeline-grow` | 左侧链条 | 渐变分段（遮罩切分），随滚动生长 |
| `.experience-bubble` | 四个节点 | 36px 液态玻璃气泡 + 白色加号，无文字；气泡中心对齐虚线 |
| `.exp-cover` | 每张卡封面 | 暖→冷连续光谱：橙粉紫、粉紫靛、紫靛蓝、靛蓝青 |
| `No.{n}` | 封面上角胶囊 | 倒序 `No.4 / No.3 / No.2 / No.1` |
| `.exp-cover-index` | 封面巨型数字 | 与胶囊一致：`04 / 03 / 02 / 01` |
| `.liquid-frame` | 四张画框 | 2px 光谱斜边 + 1px 高光描边 + 外发光 |
| `.liquid-frame-inner` | 玻璃面板 | `rgba(8,8,12,.58)` + `blur(12px)`；网格经过时被高斯模糊 |
| `GlassRefraction` | 每张卡内部 | 悬停时 WebGL 采样视口纹理，SDF 边缘折射 + 7×7 模糊；离开隐藏；四卡共享截图，滚动后悬停会重采样 |
| `.exp-keyword` | 关键词胶囊 | 悬停上浮、品牌色高亮、白色光带扫过、按下回弹 |
| 文本区 | 工作要点 | 已移除虚线下划线；正文保持深色，不渲染背景色 |

### 4.6 成果页

| 组件 | 应用 | 效果 |
| --- | --- | --- |
| `ProjectsGrid` | 三个成果卡片 | 2 列网格 |
| `ProjectCard` | 机票报价方案库 / 多语种询盘模板 / 外贸订单跟进 | 顶部主题渐变封面 + 玻璃卡片本体；悬停上浮、边框变亮 |
| `.glass-card` | 卡片容器 | 玻璃渐变 + 1px 渐变描边；不透明底避免网格透出 |

### 4.7 专长页

| 组件 / 类 | 应用 | 效果 |
| --- | --- | --- |
| `SkillsGrid` | 语言能力 / 办公工具 / 工作方式 / 业务经验 | 2×2 卡片 |
| `.skill-card` | 四张能力卡 | 指针跟随聚光灯（`--spot-x/--spot-y`） |
| `.skill-chip` | 技能标签 | 交错入场、悬停上浮、按下回弹 |
| 标题说明 | 页面说明 | 「语言能直接对接客户，工具都是日常在用，工作方式偏流程化、可交接。」 |

### 4.8 教育页

| 组件 / 类 | 应用 | 效果 |
| --- | --- | --- |
| `EducationBody` | 学校卡 + 荣誉列表 | 课程标签、荣誉条目 |
| `.edu-card.glass-panel` | 学校卡 | 关于页同款玻璃；顶部渐变线、学校名圆点放大、标签交错入场、扫光 |
| `.edu-tag` | 8 个课程标签 | 交错入场、悬停上浮 |
| `.edu-honor` | 荣誉条目 | 悬停右移 |

### 4.9 联系页

| 组件 / 类 | 应用 | 效果 |
| --- | --- | --- |
| `ContactBody` | 联系卡 | 标题、说明、邮箱 CTA、复制邮箱、信息行 |
| `ShineButton` | 邮箱按钮 | 高光扫过 + 上浮；邮箱 13px |
| 信息行 | 电话 / 坐标 / 状态 | 用电话、定位图标和青色状态点替代文字标签；值 12px |
| `PhoneReveal` | 电话 | 点击显示手机号，保护隐私 |
| 邮箱 | — | `christine_qi0701@163.com`，联系页 / 打印页 / 首页 mailto / 复制按钮统一 |

### 4.10 打印页

| 组件 | 应用 | 效果 |
| --- | --- | --- |
| `print.tsx` | `/print` | A4 版式；`@media print` 白底黑字，隐藏导航、背景、CursorGrid、页面图标、聚光灯 |

### 4.11 试验页

| 组件 | 应用 | 说明 |
| --- | --- | --- |
| `GlassRefraction` | `/glass-lab` | 舞台截图 + WebGL 折射；可切换 1/4 实例、始终/悬停/关闭、空闲预采样 |
| `CursorGrid` | 全局 + 试验 | 交互网格 |
| `MotionLab` | `/motion-lab` | 早期动效试验，未加入导航 |

### 4.12 基础 UI

| 组件 | 文件 | 应用案例 |
| --- | --- | --- |
| `Button` | `ui/button.tsx` | 首页 CTA、联系页复制、打印页返回 |
| `Card` | `ui/card.tsx` | 成果卡、信息卡、指标卡 |
| `Badge` | `ui/badge.tsx` | 经历/成果/专长/教育标签 |
| `ShineButton` | `ui/shine-button.tsx` | 联系页邮箱按钮 |
| `Sheet` | `ui/sheet.tsx` | 移动端导航抽屉 |
| `DropdownMenu` | `ui/dropdown-menu.tsx` | 已随配色菜单移除而闲置 |

---

## 5. 关键交互与实现

### 5.1 导航

- 玻璃胶囊：`.glass-panel`，暖左冷右色光、18px 模糊、1px 亮边、顶部内高光。
- 当前页下划线：通过 `offsetLeft/offsetWidth` 计算位置，使用 `translate3d` 过渡，避免 `left/width` 引发布局抖动；`will-change: transform`。
- `html { scrollbar-gutter: stable }`，防止页面高度变化时导航横移。
- 导航文字 600 字重。

### 5.2 页面切换

- `PageFade` 仅透明度过渡，避免 `transform` 影响 fixed 导航。
- 子页内容 `BlurFade` 交错入场。

### 5.3 经历时间轴

- 滚动监听用 `requestAnimationFrame` 节流；节点按滚动位置依次点亮。
- 链条渐变用 `mask-image: repeating-linear-gradient` 切成色块。
- 玻璃气泡：36px，1px 亮边、单层内高光、白色加号，中心与链条中心对齐（实测 109.00 vs 108.75）。

### 5.4 液态玻璃

- `.glass-panel`：导航、关于 trait 卡、教育学校卡。
- `.glass-card`：成果卡。
- `.liquid-frame` + `.liquid-frame-inner`：经历卡。
- 内容卡使用不透明底（`#0d0d12`），避免全局网格透出；经历卡面板保留半透明 + 12px 模糊，使网格在卡内变成高斯模糊。
- 经历卡悬停 WebGL：
  - 截图：`html2canvas-pro` 采样视口（忽略 `data-glass-ignore` 卡片），约 300–600ms，一次性；
  - 绘制：圆角 SDF + 法线偏移 + 7×7 高斯模糊 + 轻微染色，约 15–25ms/卡；
  - 预采样：页面加载约 2.4s 后；滚动后悬停自动重采样；
  - 画布在面板内部，悬停时显示折射，离开隐藏。

### 5.5 聚光灯与微交互

- 专长卡：`pointermove` 写入 `--spot-x/--spot-y`，CSS radial 聚光灯跟随。
- 关键词/课程标签：交错入场（`--i` 延迟）、悬停上浮、按下回弹。
- 关于 trait 卡：悬停上浮、玻璃高光扫过、标签下划线展开。
- 教育卡：顶部渐变线、学校圆点放大、标题 pulse。

### 5.6 命令面板

- `⌘/Ctrl + K` 或右上角搜索按钮打开。
- 支持页面、成果、打印；↑↓ 选择、Enter 执行、Esc 关闭。
- 已移除“在线简历”占位文案与配色命令。

---

## 6. 工程化与部署

### 6.1 构建

- `npm run build` = `tsc -b && vite build`，`postbuild` 生成 `dist/404.html`（SPA 回退）。
- Vite 代码分割：`glass-lab` 13KB、`html2canvas-pro` 216KB 按需加载。
- 路由由 `@tanstack/router-plugin` 生成 `routeTree.gen.ts`。

### 6.2 部署

- GitHub Actions 构建并发布到 `gh-pages` / Pages。
- 直接访问子路由时，GitHub Pages 返回 404 状态并渲染 `404.html`（应用仍能启动）；这是静态托管的已知行为。
- 字体与资源通过 `?v=n` 版本号绕过缓存。

### 6.3 性能

- CursorGrid：状态纹理仅交互时更新；空闲停止 rAF；DPR 上限 2。
- GlassRefraction：四卡共享一张截图；绘制按需；离屏不重绘。
- 图片懒加载由浏览器默认处理；无第三方大图。
- 字体 preload 仅标题子集；正文子集 `font-display: swap`。

### 6.4 可访问性 / 降级

- `prefers-reduced-motion`：关闭入场、脉冲、位移、扫光、网格揭示。
- WebGL 不可用时：CursorGrid 不绘制；经历卡回落到 CSS 玻璃。
- 打印：隐藏交互层，白底黑字。
- 图标按钮保留 `aria-label`；图标标签保留 `sr-only` 文本。
- 电话默认隐藏，点击显示。

---

## 7. 迭代里程碑（提交）

| 提交 | 内容 |
| --- | --- |
| `8b49e9b` | 路由导航、页面过渡、网格、聚光灯、教育微交互 |
| `f02be43` | 全站统一深色 Motion 风格与共享导航 |
| `b446f18` / `223225a` | 内容同步 PDF、意向岗位“工作流维护”、移除 AI 文案 |
| `a24b0fa` / `0b67123` | 得意黑 + MiSans 接入；全字符集子集 |
| `0ca53f5` | 子页渐变网格背景、字体缓存击穿 |
| `43a4523` | 首屏 CanvasText 效果 |
| `fddbc1d` / `3c1e7b9` | 导航与卡片液态玻璃；修复生产构建丢失 `backdrop-filter` |
| `e1edca8` / `4e93830` / `9b6f24a` / `766124f` | 经历卡液态画框、连续光谱、减薄、清透玻璃 |
| `91d7cf5` / `5fa70b4` | 关于 trait 卡玻璃、固定暮紫、干练 |
| `bbf0004` / `24d5fd5` / `d6dcbc3` | 关于/专长/教育文案与字体子集 |
| `e9ba2a0` | 时间轴气泡 + 加号对齐 |
| `c3b132a` / `48e0eb3` | 导航加粗、No.n、Home 玻璃 Logo；导航抖动修复 |
| `0f9ed66` | 联系页图标标签、字号、新邮箱 |
| `33d3e1a` / `84718e4` | 教育卡玻璃、封面数字倒序 |
| `8bd0596` / `5d9f09b` / `614fdba` / `3a7e950` / `cb3fc04` | 全局 CursorGrid、压暗置底、卡片遮挡、玻璃恢复与网格模糊 |

---

## 8. 已知取舍与可选项

1. **CursorGrid 与内容**：网格位于所有内容之后；玻璃卡通过不透明底或模糊避免锐利网格穿过。若希望网格只在空白区域出现，需要给内容区加不透明底板。
2. **经历卡 WebGL**：预采样约 0.3–0.6s 主线程开销；低端设备可关闭 WebGL，仅保留 CSS 玻璃。
3. **字体子集**：改文案后需重跑 `scripts/subset-fonts.py` 并递增 `?v=`，否则新字回退系统字体。
4. **静态托管**：子路由直连返回 404 状态码（页面正常），如需 200 可改用带重写能力的托管。
5. **打印页**：屏幕预览为深色，打印时切白底；隐藏所有交互层。
6. **未使用组件**：`Hero.tsx`、`Highlights.tsx`、`WorkflowShowcase.tsx`、`PageIndex.tsx`、`dot-pattern.tsx`、`motion-lab` 属于早期版本或试验，可后续清理。
