import type { PageId } from '../lib/pages'

export type Profile = {
  name: string
  latin: string
  role: string
  tagline: string
  location: string
  email: string
  phone: string
  website: string
  websiteLabel: string
  status: string
  since: string
  /** 首屏头像/3D 渲染图，例如 '/hero.jpg'；留空则显示字母占位 */
  heroImage: string
  /** 图片填充方式：照片用 cover，透明底 3D 渲染用 contain */
  heroImageFit: 'cover' | 'contain'
  summary: string[]
  facts: { label: string; value: string }[]
}

export type Highlight = {
  icon: string
  title: string
  description: string
  target: PageId
}

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  monogram: string
  highlights: string[]
  keywords: string[]
}

export type Project = {
  slug: string
  name: string
  year: string
  role: string
  glyph: string
  tone: 0 | 1 | 2
  tagline: string
  tags: string[]
  background: string
  work: string[]
  highlights: string[]
  metrics: { label: string; value: string }[]
  links: { label: string; href: string }[]
}

export type SkillGroup = {
  title: string
  en: string
  items: string[]
}

export type Education = {
  school: string
  degree: string
  period: string
  detail: string
  tags?: string[]
}

export type Resume = {
  profile: Profile
  highlights: Highlight[]
  experience: Experience[]
  projects: Project[]
  skills: SkillGroup[]
  education: Education[]
  honors: string[]
}

export const resume: Resume = {
  profile: {
    name: '祁婧',
    latin: 'Qi Jing',
    role: 'AI 工作流维护',
    tagline: '把重复的环节，做成可复用的流程。',
    location: '福建 · 厦门',
    email: '920201535@qq.com',
    phone: '151 7372 0911',
    website: '',
    websiteLabel: '',
    status: '就职机会开放',
    since: '2024',
    // 把图片放进 public/ 目录，例如 public/hero.jpg，然后填 '/hero.jpg'
    heroImage: '',
    heroImageFit: 'cover',
    summary: [
      '商务英语本科，英语专四 81 分、CET-6 586 分，能无障碍处理英文邮件与跨文化沟通，也掌握入门级日语、韩语和粤语。',
      '一年半差旅与外贸一线经验，走完了从询盘、报价、跟单到售后的完整链路。习惯把重复动作整理成模板和 SOP，让下一个人不用从头问一遍。',
      '正在系统学习 AI 工作流工具，能把「分类—提取—回复—记录」这类环节拆开，用 Coze / Dify 搭成可复用的流程。目标是把团队的重复工作交给工具，把判断留给人。',
    ],
    facts: [
      { label: '坐标', value: '福建 · 厦门（可远程）' },
      { label: '年龄', value: '24 岁' },
      { label: '关注', value: 'AI 工作流 / 流程自动化 / 客户体验' },
      { label: '最近', value: '在学 Coze、Dify 与 n8n' },
    ],
  },

  highlights: [
    {
      icon: '🌍',
      title: '英语能力',
      description: '专四 81、CET-6 586，能直接处理英文邮件与海外客户沟通。',
      target: 'about',
    },
    {
      icon: '🔁',
      title: '流程沉淀',
      description: '把询盘到成交拆成节点，沉淀报价模板、话术库与跟进台账。',
      target: 'experience',
    },
    {
      icon: '🤖',
      title: 'AI 工具',
      description: '用 Coze / Dify 搭过询盘处理流程，提示词与节点都能复用。',
      target: 'work',
    },
    {
      icon: '💬',
      title: '客户沟通',
      description: '多语种、跨时区跟进，询盘及时回复率保持 100%。',
      target: 'experience',
    },
    {
      icon: '📊',
      title: '数据整理',
      description: '用 Excel 与多维表格维护客户、订单与报价台账，口径统一。',
      target: 'skills',
    },
    {
      icon: '✈️',
      title: '差旅业务',
      description: '熟悉 Eterm 黑屏系统，做过 20+ 条航线方案的比价与优化。',
      target: 'work',
    },
  ],

  experience: [
    {
      company: '厦门找到旅行有限公司',
      role: '机票方案专员',
      period: '2025.10 — 2026.06',
      location: '厦门',
      monogram: '找',
      highlights: [
        '面向内部合作机票代理商，维护商务舱里程 / 现金机票报价方案，累计成交 46 笔，溢价利润超 2 万元。',
        '用 Eterm 优化 20 余条航线方案，把高频路线整理成可复用的比价模板，降低销售成本超万元。',
        '配合销售跟进平台投流客户，梳理从询价到出票的节点与话术，累计成功转化 11 笔。',
        '把重复问询整理成标准回复与必填信息清单，减少来回确认。',
      ],
      keywords: ['Eterm', '报价方案', '客户跟进', '模板沉淀'],
    },
    {
      company: '厦门翱新食品有限公司',
      role: '外贸业务员',
      period: '2025.04 — 2025.05',
      location: '厦门',
      monogram: '翱',
      highlights: [
        '通过阿里国际站、中国制造网发布报价并处理询盘，及时回复率 100%。',
        '依托 WhatsApp、微信做全周期跟进，把常见问题整理成多语种回复模板。',
        '用孚盟画像筛选高潜力客户，结合谷歌检索与海关数据交叉验证，邮件触达决策链角色。',
      ],
      keywords: ['询盘处理', '客户画像', '邮件触达', '多语种沟通'],
    },
    {
      company: '艾斯芸防伪技术开发（厦门）',
      role: '销售助理',
      period: '2024.11 — 2025.01',
      location: '厦门',
      monogram: '艾',
      highlights: [
        '通过参展、陌拜、电销拓展新客户，对接询价与寄样需求，协助洽谈接待。',
        '协助销售经理审核订单，安排打样、发货并跟进售后，维护订单节点台账。',
        '翻译海外客户文件，整理中英文术语表，协助开拓国内供应商渠道。',
      ],
      keywords: ['订单跟进', '售后协调', '文档翻译', '流程台账'],
    },
    {
      company: '厦门市携发塑料包装有限公司',
      role: '外贸业务员（实习）',
      period: '2024.01 — 2024.05',
      location: '厦门',
      monogram: '携',
      highlights: [
        '通过阿里国际站与展会资讯拓展海外客户，发布报价、回复询盘。',
        '在 WhatsApp、微信跟进新老客户，处理出样、验货与售后。',
        '陪同接待来访客户看厂，参与海外市场调研并推进成交。',
        '在职期间累计成交 16.5k 美金，其中新客户 14k、老客户复购 2.5k。',
      ],
      keywords: ['展会获客', '样品跟进', '客户接待', '报价谈判'],
    },
  ],

  projects: [
    {
      slug: 'flight-quote-template',
      name: '机票报价方案库',
      year: '2026',
      role: '独立负责',
      glyph: '✈️',
      tone: 0,
      tagline: '把每天重复查的航线，整理成一套能直接套用的报价模板。',
      tags: ['Eterm', '报价模板', '客户跟进', '成本优化'],
      background:
        '内部代理商每天重复询问相似的航线与价格，查询口径不统一，方案输出慢，也容易报错价。',
      work: [
        '用 Eterm 完成航线查询与比价，把高频路线固化成报价模板。',
        '统一报价口径与必填信息，减少来回确认和二次修改。',
        '按成交结果回填模板，定期删掉失效路线、补充新方案。',
        '配合销售梳理询价到出票的节点与话术，缩短客户决策时间。',
      ],
      highlights: ['成交 46 笔', '航线 20+', '溢价 2 万+'],
      metrics: [
        { label: '累计成交', value: '46 笔' },
        { label: '优化航线', value: '20+' },
        { label: '溢价利润', value: '2w+' },
        { label: '转化客户', value: '11 笔' },
      ],
      links: [],
    },
    {
      slug: 'inquiry-templates',
      name: '多语种询盘回复模板',
      year: '2025',
      role: '主责',
      glyph: '💬',
      tone: 1,
      tagline: '渠道多、语言杂，就用一套模板把回复速度和口径都稳住。',
      tags: ['WhatsApp', '邮件', '询盘', '话术库'],
      background:
        '询盘来自阿里国际站、中国制造网、WhatsApp 与微信，语言和问题类型都不一样，回复慢就容易丢单。',
      work: [
        '按渠道与问题类型整理高频问题，拆成可复用的回复模块。',
        '写中英文回复模板与必填信息清单，保证关键信息一次问全。',
        '用孚盟画像、谷歌检索与海关数据筛选客户，再决定跟进优先级。',
        '记录回复与转化结果，按月更新模板，删掉没人用的段落。',
      ],
      highlights: ['及时回复 100%', '覆盖 4 个渠道', '模板可复用'],
      metrics: [
        { label: '及时回复', value: '100%' },
        { label: '覆盖渠道', value: '4' },
        { label: '跟进语言', value: '中英' },
        { label: '模板', value: '1 套' },
      ],
      links: [],
    },
    {
      slug: 'ai-inquiry-flow',
      name: 'AI 询盘处理流程',
      year: '2026',
      role: '独立实践',
      glyph: '🤖',
      tone: 2,
      tagline: '把「分类—提取—回复—记录」串成一条能跑通的流程。',
      tags: ['Coze', 'Dify', '提示词', '飞书多维表格'],
      background:
        '目标是 AI 工作流维护，于是用最熟悉的询盘场景练手：把重复的判断和录入交给工具，人只看结果。',
      work: [
        '在 Coze / Dify 里搭「询盘分类 → 要点提取 → 回复草稿」三步流程。',
        '用结构化提示词固定语气、必填字段与输出格式，减少反复改稿。',
        '把结果写回飞书多维表格，形成可查询、可统计的跟进台账。',
        '记录失败样例，逐条迭代提示词与节点，保证换个人也能复现。',
      ],
      highlights: ['已跑通', '三步节点', '可复用'],
      metrics: [
        { label: '流程节点', value: '3' },
        { label: '使用工具', value: '2' },
        { label: '产出模板', value: '1 套' },
        { label: '状态', value: '可复用' },
      ],
      links: [],
    },
  ],

  skills: [
    {
      title: 'AI 与自动化',
      en: 'AI & Automation',
      items: ['提示词设计', 'Coze / Dify（入门）', 'n8n（了解）', '飞书多维表格', 'API 基础概念', '流程梳理'],
    },
    {
      title: '办公与内容',
      en: 'Office & Content',
      items: ['Excel', 'Word / PPT', '飞书', '醒图', '剪映', '数据台账维护'],
    },
    {
      title: '语言能力',
      en: 'Languages',
      items: ['英语（专四 81 / CET-6 586）', '日语（入门）', '韩语（入门）', '粤语（入门）'],
    },
    {
      title: '业务经验',
      en: 'Business',
      items: ['询盘处理', '报价与跟单', '客户维护', '售后协调', 'Eterm 黑屏系统'],
    },
  ],

  education: [
    {
      school: '湖南工程学院',
      degree: '商务英语 · 本科',
      period: '2020.09 — 2024.06',
      detail: '主修国际市场营销、国际贸易实务、商务英语函电、跨文化交际与翻译等课程。',
      tags: [
        '国际市场营销',
        '国际结算',
        '国际贸易实务',
        '商务英语函电',
        '外贸单证实务',
        '跨文化交际',
        '翻译',
        '经济学',
      ],
    },
  ],

  honors: [
    '英语专业四级（TEM-4）81 分',
    'CET-6 586 分 · CET-4 637 分',
    '独自旅行日、韩、新、马、泰、老、俄，跨文化沟通无障碍',
    '掌握入门级日语、韩语与粤语，可做基础日常沟通',
  ],
}
