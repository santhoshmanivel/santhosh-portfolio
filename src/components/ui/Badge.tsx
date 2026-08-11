import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface BadgeProps {
  children: ReactNode
  tone?: 'gold' | 'periwinkle' | 'sage' | 'neutral'
  className?: string
}

const toneStyles: Record<NonNullable<BadgeProps['tone']>, string> = {
  gold: 'bg-gold/10 text-gold border-gold/25',
  periwinkle: 'bg-periwinkle/10 text-periwinkle border-periwinkle/25',
  sage: 'bg-sage/10 text-sage border-sage/25',
  neutral: 'bg-ink/5 text-ink-soft border-border/15',
}

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs',
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  )
}
