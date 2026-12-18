"""按站点实际用字重新生成中文 Web 字体子集。

用法：
    python scripts/subset-fonts.py

依赖：
    python -m pip install fonttools brotli

说明：
    - 扫描 src/ 与 index.html 里出现的所有字符，生成 scripts/font-charset.txt。
    - 得意黑（标题）只取首屏与 H1/H2 需要的字，体积要小，所以额外限定在
      DISPLAY_TEXT 里；改了大标题文案后记得同步这个字符串。
    - 输出到 public/fonts/*.woff2，构建时由 Vite 直接拷贝。
"""

from __future__ import annotations

import io
import re
import sys
import urllib.request
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".font-sources"
FONT_DIR = ROOT / "public" / "fonts"
CHARSET_FILE = ROOT / "scripts" / "font-charset.txt"

SOURCES = {
    "MiSansVF.ttf": "https://raw.githubusercontent.com/dsrkafuu/misans/main/raw/Normal/MiSansVF.ttf",
    "SmileySans.woff2": "https://cdn.jsdelivr.net/npm/@fontsource/smiley-sans@5.2.2/files/smiley-sans-chinese-simplified-400-italic.woff2",
}

# 得意黑只用在这些大标题上；改文案后同步这里再跑一次脚本。
DISPLAY_TEXT = (
    "把重复的事，做成稳定的流程。稳住细节，也接得住变化。四段经历，一条链路。"
    "语言、工具，和做事的方式。商务英语，跨文化的底子。聊聊流程可以怎么维护。"
    "关于经历成果专长教育联系机票报价方案库多语种询盘回复模板外贸订单与售后跟进"
    "祁婧工作流维护"
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    " ·—…“”‘’《》、，。！？：；（）【】%/-+"
)

EXTRA = "·—…“”‘’《》、，。！？：；（）【】0123456789%/-+"

SCAN_SUFFIXES = {".ts", ".tsx", ".css", ".html"}


def collect_charset() -> str:
    chars: set[str] = set()
    targets = [ROOT / "index.html"]
    for path in ROOT.joinpath("src").rglob("*"):
        if path.suffix in SCAN_SUFFIXES and path.is_file():
            targets.append(path)
    for path in targets:
        for ch in path.read_text(encoding="utf-8"):
            code = ord(ch)
            if code >= 32:
                chars.add(ch)
    chars.update(EXTRA)
    return "".join(sorted(chars))


def download(name: str, url: str) -> Path:
    CACHE.mkdir(exist_ok=True)
    target = CACHE / name
    if not target.exists():
        print(f"下载 {name} …")
        with urllib.request.urlopen(url) as resp, open(target, "wb") as fh:
            fh.write(resp.read())
    return target


def build(source: Path, text: str, out: Path) -> None:
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "liga", "clig", "calt"]
    options.drop_tables += ["DSIG"]
    font = subset.load_font(str(source), options)
    sub = subset.Subsetter(options)
    sub.populate(text=text)
    sub.subset(font)
    subset.save_font(font, str(out), options)
    size = out.stat().st_size / 1024
    print(f"{out.relative_to(ROOT)}  {size:.1f} KB")


def main() -> int:
    charset = collect_charset()
    CHARSET_FILE.write_text(charset, encoding="utf-8")
    cjk = sum(1 for c in charset if ord(c) > 0x2E80)
    print(f"字符集 {len(charset)} 个（中文 {cjk} 个）")

    FONT_DIR.mkdir(parents=True, exist_ok=True)
    build(download("MiSansVF.ttf", SOURCES["MiSansVF.ttf"]), charset, FONT_DIR / "MiSans-subset.woff2")

    display = "".join(sorted(set(DISPLAY_TEXT)))
    missing = [c for c in display if ord(c) > 0x2E80 and c not in charset]
    if missing:
        print(f"提示：标题字体包含站点未出现的字：{''.join(missing)}", file=sys.stderr)
    build(download("SmileySans.woff2", SOURCES["SmileySans.woff2"]), display, FONT_DIR / "SmileySans-subset.woff2")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
