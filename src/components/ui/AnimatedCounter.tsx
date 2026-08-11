import { useCountUp } from '@/hooks/useCountUp'

interface AnimatedCounterProps {
  value: number
  decimals?: number
  suffix?: string
  className?: string
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  className,
}: AnimatedCounterProps) {
  const { ref, display } = useCountUp(value, decimals)

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  )
}
