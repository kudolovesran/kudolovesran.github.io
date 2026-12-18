import { Link } from '@tanstack/react-router'
import { ArrowRightIcon } from './Icons'
import { Card } from './ui/card'

const STEPS = [
  {
    id: '01',
    title: '询盘进入',
    tool: '平台 / WhatsApp',
    desc: '各渠道消息先汇总到一处，去掉重复与广告，留下需要人回的。',
    output: '待处理询盘',
  },
  {
    id: '02',
    title: 'AI 分类',
    tool: 'Coze / Dify',
    desc: '按产品、地区、意向强度打标签，决定谁先回、谁再等等。',
    output: '标签 + 优先级',
  },
  {
    id: '03',
    title: '要点提取',
    tool: '结构化提示词',
    desc: '抽出数量、规格、交期、预算；缺哪一项，自动列出来。',
    output: '结构化要点',
  },
  {
    id: '04',
    title: '草稿与台账',
    tool: '模板 + 多维表格',
    desc: '生成中英文回复草稿，人工确认后发送，并回写跟进台账。',
    output: '回复草稿 + 记录',
  },
]

export function WorkflowShowcase() {
  return (
    <div className="no-print rounded-2xl border border-line bg-soft/60 p-4 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-ink-3 uppercase">
            How a request flows
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">
            一条询盘，怎么走完四步
          </h3>
        </div>
        <span className="chip">示例流程 · 可换成你的真实业务</span>
      </div>

      <ol className="mt-5 grid gap-3 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li key={step.id} className="min-w-0">
            <Card className="flex h-full flex-col p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-base font-medium tracking-tight text-brand">
                  {step.id}
                </span>
                <span className="chip">{step.tool}</span>
              </div>

              <h4 className="mt-3 text-sm font-semibold tracking-tight">{step.title}</h4>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-2">{step.desc}</p>

              <div className="mt-auto flex items-center gap-1.5 border-t border-line pt-2.5 font-mono text-[10px] text-ink-3">
                <ArrowRightIcon className="size-3 shrink-0 text-brand" />
                {step.output}
              </div>
            </Card>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="border border-line bg-surface px-4 py-3">
          <p className="font-mono text-[10px] tracking-wider text-ink-3">以前</p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-2">
            查资料 → 写回复 → 记表格 → 追进度，每一步都要人切一次窗口。
          </p>
        </div>
        <div className="rounded-xl border border-brand/25 bg-surface px-4 py-3">
          <p className="font-mono text-[10px] tracking-wider text-brand">现在</p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-2">
            工具跑完四步，人只做两件事：确认判断、按下发送。
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-ink-3">
          流程会随业务变化调整，节点和提示词都需要持续维护。
        </p>
        <Link
          to="/work/$slug"
          params={{ slug: 'ai-inquiry-flow' }}
          className="group inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-ink uppercase underline decoration-1 underline-offset-4 transition hover:text-brand"
        >
          查看完整案例
          <ArrowRightIcon className="size-3.5 transition group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  )
}
