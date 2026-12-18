# 字体系统

站点用两套中文字体，加一套等宽字体，均为 OFL / 免费商用授权，且已在本仓库内做子集化。

| 角色 | 字体 | 变量 | 用在哪里 |
| --- | --- | --- | --- |
| 标题 | 得意黑 Smiley Sans | `--font-display` | 首屏 H1、页面 H1、落地页区块 H2、成果详情 H1 |
| 正文 | MiSans（可变字重 150–700） | `--font-sans` | 正文、卡片、公司名、导航、按钮 |
| 标签 | 系统等宽 | `--font-mono` | 编号、英文小标签、`01 / INBOX` 之类 |

## 文件

- `public/fonts/SmileySans-subset.woff2` — 约 16 KB，只含大标题用字。
- `public/fonts/MiSans-subset.woff2` — 约 237 KB，覆盖全站正文用字，保留 `wght` 可变轴。
- `scripts/font-charset.txt` — 当前扫描出的字符集，方便比对。

## 重新生成

改过文案（尤其是大标题）之后需要重新子集，否则新字会掉回系统字体：

```bash
python -m pip install fonttools brotli
python scripts/subset-fonts.py
```

脚本会：

1. 扫描 `src/**` 与 `index.html` 的字符，写入 `scripts/font-charset.txt`；
2. 首次运行时把源字体下载到 `.font-sources/`（已 gitignore）；
3. 输出两份 `woff2` 到 `public/fonts/`。

得意黑只保留 `scripts/subset-fonts.py` 里 `DISPLAY_TEXT` 声明的字符，所以改了大标题记得同步该字符串。

## 排版约定

- `.font-display` 固定 `font-weight: 400`、`letter-spacing: 0.01em`：得意黑本身只有 400 一个字重，它自带轻微倾斜与切角，不需要再加负字距，否则细笔画会粘在一起。
- 标题行高保持 `1.02–1.06`，比原来的 `0.95` 略松，给倾斜的字身留出呼吸。
- 正文行高 `1.9`，`--font-sans` 优先 MiSans，随后才是系统字体兜底。
- 首屏只 preload 标题子集（`index.html` 里的 `<link rel="preload">`），正文子集体积较大，交给 `font-display: swap` 异步替换。
