export type PageId =
  | 'about'
  | 'experience'
  | 'work'
  | 'skills'
  | 'education'
  | 'contact'

export type PageMeta = {
  id: PageId
  to: '/about' | '/experience' | '/work' | '/skills' | '/education' | '/contact'
  label: string
  en: string
  no: string
  blurb: string
}

export const PAGES: PageMeta[] = [
  {
    id: 'about',
    to: '/about',
    label: '关于',
    en: 'About',
    no: '01',
    blurb: '商务英语背景，一年半外贸与差旅一线经验，关注流程梳理与客户跟进。',
  },
  {
    id: 'experience',
    to: '/experience',
    label: '经历',
    en: 'Experience',
    no: '02',
    blurb: '从机票方案到外贸跟单，四段经历走的其实是同一条链路。',
  },
  {
    id: 'work',
    to: '/work',
    label: '成果',
    en: 'Work',
    no: '03',
    blurb: '三个做过的成果：报价模板、询盘话术与订单跟进台账。',
  },
  {
    id: 'skills',
    to: '/skills',
    label: '专长',
    en: 'Skills',
    no: '04',
    blurb: '语言能直接对接客户，工具都是日常在用，工作方式偏流程化、可交接。',
  },
  {
    id: 'education',
    to: '/education',
    label: '教育',
    en: 'Education',
    no: '05',
    blurb: '商务英语本科，以及英语与跨文化沟通相关的证书。',
  },
  {
    id: 'contact',
    to: '/contact',
    label: '联系',
    en: 'Contact',
    no: '06',
    blurb: '在看新机会，也愿意聊聊流程自动化可以怎么做。',
  },
]

export const PAGE_IDS: PageId[] = PAGES.map((page) => page.id)

export function findPage(id: string): PageMeta | undefined {
  return PAGES.find((page) => page.id === id)
}

export function findPageByPath(pathname: string): PageMeta | undefined {
  return PAGES.find(
    (page) => pathname === page.to || pathname.startsWith(`${page.to}/`),
  )
}
