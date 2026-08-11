import type { LucideIcon } from 'lucide-react'

export interface NavLink {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
}

export type SkillLevel = 'learning' | 'comfortable' | 'confident'

export interface Skill {
  name: string
  level: SkillLevel
  icon: LucideIcon
}

export interface SkillCategory {
  id: string
  title: string
  tableName: string // schema-style label, e.g. "languages"
  icon: LucideIcon
  skills: Skill[]
}

export interface ProjectLink {
  /** Real URL, or a TODO sentinel the UI renders as a graceful placeholder. */
  href: string
  isPlaceholder: boolean
}

export interface Project {
  id: string
  title: string
  category: string
  description: string
  features: string[]
  technologies: string[]
  github?: ProjectLink
  demo?: ProjectLink
}

export interface EducationEntry {
  id: string
  institution: string
  credential: string
  detail: string
  period: string
  score: string
}

export interface Certification {
  id: string
  title: string
  issuer: string
}

export interface Achievement {
  id: string
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface Stat {
  label: string
  value: number
  suffix?: string
  decimals?: number
}

export interface JourneyMilestone {
  id: string
  commitLabel: string // git-log style short label, e.g. "feat: first CRUD app"
  title: string
  description: string
}
