import { SectionHeading } from '@/components/ui/SectionHeading'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { Reveal } from '@/components/ui/Reveal'
import { stats } from '@/data/stats'

export function Statistics() {
  return (
    <section id="stats" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading eyebrow="metrics" title="By the Numbers" />

        <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="rounded-2xl border border-border/10 bg-surface/[0.03] px-6 py-8 text-center">
                <p className="font-display text-4xl font-semibold text-gold sm:text-5xl">
                  <AnimatedCounter
                    value={stat.value}
                    decimals={stat.decimals ?? 0}
                    suffix={stat.suffix ?? ''}
                  />
                </p>
                <p className="mt-2 text-xs text-ink-soft sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
