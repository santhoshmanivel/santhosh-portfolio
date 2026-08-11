import { GraduationCap } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'
import { education } from '@/data/education'

export function Education() {
  return (
    <section id="education" className="bg-bg-soft py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="education"
          title="Academic Background"
          description="My educational journey and the key milestones that shaped my Computer Science career."
        />

        <div className="relative mt-14 max-w-3xl">
          <div
            className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-gold/40 via-border/20 to-transparent"
            aria-hidden="true"
          />

          <ul className="space-y-10">
            {education.map((entry, i) => (
              <Reveal key={entry.id} delay={i * 0.12}>
                <li className="relative flex gap-6 pl-0">
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-bg text-gold">
                    <GraduationCap className="h-4 w-4" />
                  </span>

                  <GlassCard className="flex-1 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                        {entry.institution}
                      </h3>
                      <span className="font-mono text-xs text-gold">
                        {entry.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-periwinkle">
                      {entry.credential}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {entry.detail}
                    </p>
                    <p className="mt-3 font-mono text-xs text-ink-soft/70">
                      {entry.score}
                    </p>
                  </GlassCard>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
