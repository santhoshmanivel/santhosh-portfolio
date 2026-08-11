import { Trophy } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'
import { achievements } from '@/data/achievements'

export function Achievements() {
  return (
    <section id="achievements" className="bg-bg-soft py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="achievements"
          title="Achievements & Participation"
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {achievements.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1}>
              <GlassCard hover className="h-full p-6">
                <Trophy className="h-5 w-5 text-gold" />
                <h3 className="mt-4 font-display text-sm font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
