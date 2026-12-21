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
  /** 关于页底部的三段自我评价（原主页「关于」区块） */
  traits: { title: string; text: string }[]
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
    role: '工作流维护',
    tagline: '把重复的环节，做成可复用的流程。',
    location: '福建 · 厦门',
    email: 'christine_qi0701@163.com',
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
      '一年半差旅与外贸一线经验，走完了从询盘、报价、跟单到售后的完整链路。更擅长把零散动作整理成流程：统一口径、留下模板、记录例外，让下一个人接手时不用重新摸索。',
    ],
    facts: [
      { label: '坐标', value: '福建 · 厦门' },
      { label: '年龄', value: '24 岁' },
      { label: '学历', value: '商务英语 · 本科' },
      { label: '英语', value: '专四 81 / CET-6 586' },
    ],
    traits: [
      {
        title: '干练',
        text: '灵活变通，头脑冷静，抗压能力强，擅长处置突发事件和统筹协商。',
      },
      {
        title: '好学',
        text: '乐观开朗，擅于接受新生事物，具备创新思维，持续学习践行者。',
      },
      {
        title: '敏锐',
        text: '国内主流社媒平台活跃用户，对新潮话题、热点事件保有高敏感度。',
      },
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
      description: '把询盘到售后拆成节点，沉淀报价模板、话术库与跟进台账。',
      target: 'experience',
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
      description: '用 Excel 维护客户、订单与报价台账，口径统一。',
      target: 'skills',
    },
    {
      icon: '✈️',
      title: '差旅业务',
      description: '熟悉 Eterm 黑屏系统，做过 20+ 条航线方案的比价与优化。',
      target: 'work',
    },
    {
      icon: '🧭',
      title: '稳定抗压',
      description: '擅长处置突发事件和统筹协商，能在多任务里保持节奏。',
      target: 'about',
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
        '面向公司内部合作机票代理商，销售商务舱里程 / 现金机票，累计成交 46 笔，实现溢价利润超两万元。',
        '熟练运用黑屏系统（Eterm）优化航线方案 20 余条，有效降低销售成本超万元。',
        '配合公司销售专员为客户提供高性价比机票购买方案，助力平台投流优质客户转化，累计成功转化 11 笔。',
      ],
      keywords: ['Eterm', '报价方案', '客户跟进', '成本优化'],
    },
    {
      company: '厦门翱新食品有限公司',
      role: '外贸业务员',
      period: '2025.04 — 2025.05',
      location: '厦门',
      monogram: '翱',
      highlights: [
        '利用阿里国际站及中国制造网等 B2B 平台，发布产品报价并高效处理询盘，及时回复率 100%。',
        '依托 WhatsApp、微信等国际社交媒介，提供全周期需求跟进服务。',
        '基于孚盟系统画像筛选高潜力客户，利用谷歌检索和海关贸易数据交叉验证，通过邮件沟通及时锁定决策链角色。',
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
        '通过参展、陌拜、电销拓展新客户，对接客户询价、寄样需求，协助人事处理洽谈接待事宜。',
        '协助销售经理审核订单，安排工厂打样、发货，跟进售后整合客诉。',
        '翻译对接海外客户的文件，开拓外贸厂商的国内供应商渠道。',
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
        '利用阿里国际站、展会资讯拓展海外客户，发布报价、回复询盘以挖掘市场需求。',
        '在 WhatsApp、WeChat 上跟进新老顾客需求，处理出样、验货、售后等相关事宜。',
        '陪同接待来访参展客户看厂，合作完成海外市场调研，详聊产品细节以达成交易。',
        '在职期间累计成交 16.5k 美金，其中维系老客户订单超 2.5k 美金，自主开发新客户订单达 14k 美金。',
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
      slug: 'order-followup',
      name: '外贸订单与售后跟进',
      year: '2024',
      role: '参与',
      glyph: '📦',
      tone: 2,
      tagline: '从询价、打样到出货和售后，把每个节点都记在台账里。',
      tags: ['阿里国际站', '展会', '打样', '售后'],
      background:
        '客户从展会或平台进来后，询价、寄样、打样、发货、售后分散在不同人手里，容易漏节点。',
      work: [
        '接待来访客户看厂，记录需求并同步给工厂与销售。',
        '跟进询价、寄样、验货与出货节点，维护订单台账。',
        '处理售后与客诉，把常见问题整理成回复口径。',
        '协助海外市场调研，补充产品细节与报价信息。',
      ],
      highlights: ['成交 16.5k 美金', '新客户 14k', '老客户 2.5k'],
      metrics: [
        { label: '累计成交', value: '16.5k' },
        { label: '新客户', value: '14k' },
        { label: '老客户', value: '2.5k' },
        { label: '跟进环节', value: '5' },
      ],
      links: [],
    },
  ],

  skills: [
    {
      title: '语言能力',
      en: 'Language',
      items: [
        '英语专四 81',
        'CET-6 586',
        'CET-4 637',
        '日语（入门）',
        '粤语（入门）',
        '韩语（入门）',
      ],
    },
    {
      title: '办公工具',
      en: 'Tools',
      items: ['Office', '醒图', '剪映', '阿里国际站', '中国制造网', 'WhatsApp / 微信'],
    },
    {
      title: '工作方式',
      en: 'Work Style',
      items: ['流程梳理', '统筹协商', '突发事件处置', '跨文化沟通', '持续学习'],
    },
    {
      title: '业务经验',
      en: 'Business',
      items: ['询盘处理', '报价与跟单', '客户维护', '售后协调', 'Eterm'],
    },
  ],

  education: [
    {
      school: '湖南工程学院',
      degree: '商务英语 · 本科',
      period: '2020.09 — 2024.06',
      detail:
        '主修课程：国际市场营销、国际结算、国际贸易实务、商务英语函电、外贸单证实务、跨文化交际、翻译、经济学等。',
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
    '掌握入门级日语、粤语、韩语，可做基础日常沟通',
  ],
}
