import { useState, type MouseEvent, type ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  variant?: ButtonVariant
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

interface Ripple {
  id: number
  x: number
  y: number
  size: number
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-gold text-bg font-medium hover:brightness-110 shadow-[0_8px_24px_-8px_rgb(var(--gold)/0.55)]',
  secondary:
    'glass-strong text-ink hover:border-periwinkle/40 hover:text-periwinkle',
  ghost: 'text-ink-soft hover:text-ink',
}

export const buttonBaseClasses =
  'relative isolate overflow-hidden inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-periwinkle'

interface LinkButtonProps extends Omit<HTMLMotionProps<'a'>, 'children'> {
  children: ReactNode
  variant?: ButtonVariant
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

/**
 * Anchor-semantics twin of Button — for real navigation (résumé download,
 * GitHub/LinkedIn, mailto). Keeping this separate from Button avoids the
 * type gymnastics of a single polymorphic component while still sharing
 * the same visual language via buttonBaseClasses + variantStyles.
 */
export function LinkButton({
  children,
  variant = 'primary',
  icon,
  iconPosition = 'right',
  className,
  ...props
}: LinkButtonProps) {
  return (
    <motion.a
      className={cn(buttonBaseClasses, variantStyles[variant], className)}
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -2 }}
      {...props}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </motion.a>
  )
}

/**
 * Shared button used for every CTA on the site. Handles the "ripple on
 * click" micro-interaction itself so individual sections never re-implement
 * click math — each ripple is a short-lived absolutely-positioned span that
 * removes itself once its animation ends.
 */
export function Button({
  children,
  variant = 'primary',
  icon,
  iconPosition = 'right',
  className,
  onClick,
  ...props
}: ButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([])

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget
    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 1.4
    const ripple: Ripple = {
      id: Date.now(),
      x: event.clientX - rect.left - size / 2,
      y: event.clientY - rect.top - size / 2,
      size,
    }
    setRipples((prev) => [...prev, ripple])
    onClick?.(event)
  }

  const removeRipple = (id: number) =>
    setRipples((prev) => prev.filter((r) => r.id !== id))

  return (
    <motion.button
      className={cn(buttonBaseClasses, variantStyles[variant], className)}
      whileTap={{ scale: 0.97 }}
      onClick={handleClick}
      {...props}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}

      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          onAnimationEnd={() => removeRipple(ripple.id)}
          className="pointer-events-none absolute rounded-full bg-white/40 animate-ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </motion.button>
  )
}
