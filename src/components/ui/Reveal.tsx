import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  /** Direction the content travels in from. Defaults to a gentle rise. */
  direction?: 'up' | 'left' | 'right' | 'none'
}

const offsets: Record<NonNullable<RevealProps['direction']>, { x?: number; y?: number }> = {
  up: { y: 28 },
  left: { x: -28 },
  right: { x: 28 },
  none: {},
}

/**
 * Fades and slides content in once it scrolls into view. Centralizing this
 * keeps every section's reveal timing consistent instead of scattering
 * bespoke motion props across the codebase.
 */
export function Reveal({ children, delay = 0, className, direction = 'up' }: RevealProps) {
  const offset = offsets[direction]

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  )
}
