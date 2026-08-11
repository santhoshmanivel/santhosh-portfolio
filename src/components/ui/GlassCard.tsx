import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/cn'

interface GlassCardProps extends HTMLMotionProps<'div'> {
  hover?: boolean
  strong?: boolean
}

/**
 * The base surface used by every card on the site: a translucent,
 * blurred panel with a hairline border. `hover` adds the lift + glow used
 * for interactive cards (skills, projects); static cards (stats, FAQ) omit it.
 */
export function GlassCard({
  children,
  hover = false,
  strong = false,
  className,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        strong ? 'glass-strong' : 'glass',
        'rounded-2xl',
        hover &&
          'transition-shadow duration-300 hover:border-gold/30 hover:shadow-[0_0_0_1px_rgb(var(--gold)/0.15),0_20px_40px_-20px_rgb(var(--gold)/0.25)]',
        className
      )}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
