import type { ComponentType } from "react"

export type Locale = "en" | "id"

export type LocalizedText = Record<Locale, string>

export interface NavItem {
  id: string
  path: string
  label: LocalizedText
  meta: LocalizedText
  isMonoMeta?: boolean
  icon: ComponentType<{ className?: string }>
}

export interface ProfileFact {
  label: LocalizedText
  value: LocalizedText
}

export interface QuickEntry {
  path: string
  title: LocalizedText
  count: LocalizedText
  description: LocalizedText
  actionLabel: LocalizedText
  icon: ComponentType<{ className?: string }>
}

export interface ExperienceRole {
  id: string
  role: LocalizedText
  company: string
  isCurrent: boolean
  employmentType: LocalizedText
  period: LocalizedText
  location: LocalizedText
  highlights: Record<Locale, string[]>
  skills: string[]
  internalLink: {
    path: string
    label: LocalizedText
  }
  externalLink?: {
    href: string
    label: string
  }
}

export interface FlowRow {
  label?: LocalizedText
  operator?: "→" | "+" | "formula"
  steps: Record<Locale, string[]>
}

export interface CaseMetric {
  value: LocalizedText
  label: LocalizedText
}

export interface ExperienceOriginRef {
  label: LocalizedText
  isWork: boolean
  path?: string
}

export interface CaseStudy {
  slug: string
  code: string
  tabLabel: LocalizedText
  category: LocalizedText
  title: LocalizedText
  scopeBadge?: LocalizedText
  experienceRef?: ExperienceOriginRef
  isInternal?: boolean
  liveUrl?: string
  disclaimer?: LocalizedText
  problem: LocalizedText
  built: LocalizedText
  flowHeading: LocalizedText
  flows: FlowRow[]
  extraSection?: {
    label: LocalizedText
    items: Record<Locale, string[]>
  }
  challenge: LocalizedText
  stack: Record<Locale, string[]>
  metrics: CaseMetric[]
}

export interface LiveDemoItem {
  id: string
  tag: LocalizedText
  experienceRef?: ExperienceOriginRef
  title: LocalizedText
  description: LocalizedText
  features: Record<Locale, string[]>
  href: string
  urlLabel: LocalizedText
  ctaLabel: LocalizedText
  disclaimer?: LocalizedText
}

export interface AnalystProject {
  id: string
  context: LocalizedText
  title: LocalizedText
  category: LocalizedText
  description: LocalizedText
  features: Record<Locale, string[]>
  deliverables: Record<Locale, string[]>
  docsUrl?: string
}

export interface ContactChannel {
  id: string
  label: LocalizedText
  value: string
  isMonoValue?: boolean
  description: LocalizedText
  href: string
  external: boolean
  copyable?: boolean
  icon: ComponentType<{ className?: string }>
}
