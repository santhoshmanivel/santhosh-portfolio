import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion, animate } from 'framer-motion'

/**
 * Animates a number from 0 up to `value` once the returned ref scrolls
 * into view. Respects prefers-reduced-motion by jumping straight to the
 * final value instead of counting.
 */
export function useCountUp(value: number, decimals = 0, duration = 1.6) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const prefersReducedMotion = useReducedMotion()
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (!isInView) return

    if (prefersReducedMotion) {
      setDisplay(value.toFixed(decimals))
      return
    }

    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
    })

    return () => controls.stop()
  }, [isInView, value, decimals, duration, prefersReducedMotion])

  return { ref, display }
}
