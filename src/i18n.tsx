import { createContext, useContext, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'zh'

/** A bilingual string. `pick` resolves it against the active language. */
export type Bi = { en: string; zh: string }

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  pick: (bi: Bi) => string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')

  const value: LangContextValue = {
    lang,
    setLang,
    pick: (bi) => bi[lang],
  }

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within a LanguageProvider')
  return ctx
}

/**
 * UI chrome strings. Kept in one place so the EN / 中文 toggle covers every
 * navigation label, heading, button and footer line — not just body copy.
 */
export const UI = {
  // Wordmark / identity
  name: { en: 'LYNN LIU', zh: 'LYNN LIU' },
  tagline: {
    en: 'Research & Creative Practice',
    zh: '学术研究 · 数字创意实践',
  },

  // Navigation
  navResearch: { en: 'Research', zh: '研究' },
  navDigital: { en: 'Digital Lab', zh: '数字实验室' },
  navCuratorial: { en: 'Curatorial', zh: '策展' },
  navAwards: { en: 'Awards', zh: '奖项' },
  navPhilosophy: { en: 'Beyond the CV', zh: '简历之外' },

  // Shared actions
  back: { en: 'Back', zh: '返回' },

  // Home section titles
  aboutMe: { en: 'About Me', zh: '关于我' },

  // Home (was the About page, merged into the homepage 2026-12-13)
  aboutEducation: { en: 'Education', zh: '教育经历' },
  aboutTrajectory: { en: 'Research Trajectory', zh: '研究脉络' },
  aboutInterests: { en: 'Research Interests', zh: '研究方向' },

  // Research page
  researchTitle: { en: 'Research', zh: '研究' },
  publications: { en: 'Publications', zh: '论文' },
  researchProjects: { en: 'Research Projects', zh: '研究项目' },
  pubOverview: { en: 'Overview', zh: '内容概要' },

  // Research detail
  rdOverview: { en: 'Overview', zh: '项目概述' },
  rdDetails: { en: 'Project Details', zh: '项目信息' },
  rdRole: { en: 'Role', zh: '角色' },
  rdPeriod: { en: 'Period', zh: '时间' },
  rdFunder: { en: 'Funder / Host', zh: '基金 / 主办单位' },

  // Digital Lab page
  digitalTitle: { en: 'Digital Lab', zh: '数字实验室' },
  wdOverview: { en: 'Overview', zh: '项目概述' },
  wdDetails: { en: 'Project Details', zh: '项目信息' },
  wdProgramme: { en: 'Programme / Context', zh: '项目 / 背景' },
  wdRole: { en: 'Role', zh: '角色' },
  wdDate: { en: 'Date', zh: '时间' },
  wdVenue: { en: 'Venue', zh: '地点' },
  wdAward: { en: 'Award / Selection', zh: '奖项 / 入选' },

  // Curatorial page
  curatorialTitle: { en: 'Curatorial Practice', zh: '策展实践' },
  curRole: { en: 'Role', zh: '角色' },
  curPeriod: { en: 'Period', zh: '时间' },
  curAward: { en: 'Award', zh: '奖项' },
  curHost: { en: 'Venue / Host', zh: '地点 / 主办' },

  // Awards page
  awardsHonors: { en: 'Awards & Honors', zh: '奖项与荣誉' },
  awardsNote: {
    en: 'Honours and awards recognised by national, provincial and university bodies, and at national and international competitions. Newest first.',
    zh: '由国家、省级与校级单位认定，以及在国内外竞赛中获得的荣誉与奖项，按时间倒序排列。',
  },

  // Beyond the CV page
  philosophyTitle: { en: 'Beyond the CV', zh: '简历之外' },

  // Footer
  footerExplore: { en: 'Explore', zh: '浏览' },
  footerConnect: { en: 'Connect', zh: '联系' },
  footerStatusBadge: { en: 'AI Q&A · In development', zh: '人工智能问答 · 开发中' },
  footerStatus: {
    en: 'The site is live. The AI Q&A feature is currently under development and not yet open.',
    zh: '网站已上线。人工智能问答功能正在开发维护中，暂未开放。',
  },
  copyright: {
    en: 'Copyright © 2026 Lynn Liu. All rights reserved.',
    zh: '版权所有 © 2026 Lynn Liu。保留所有权利。',
  },
} as const

export type UIKey = keyof typeof UI
