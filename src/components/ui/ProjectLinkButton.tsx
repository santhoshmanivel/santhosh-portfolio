import type { ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'
import type { ProjectLink } from '@/types'

interface ProjectLinkButtonProps {
  link: ProjectLink
  icon?: ReactNode
  label: string
}

export function ProjectLinkButton({
  link,
  icon,
  label,
}: ProjectLinkButtonProps) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-border/50 bg-surface/40 px-3.5 py-2 text-xs font-medium text-ink transition-all duration-200 hover:border-gold/40 hover:bg-gold/10 hover:text-gold"
    >
      {icon ?? <ExternalLink className="h-3.5 w-3.5" />}
      <span>{label}</span>
    </a>
  )
}