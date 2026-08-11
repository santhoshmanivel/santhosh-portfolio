import { BadgeCheck } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'
import { certifications } from '@/data/certifications'

export function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="certifications"
          title="Certifications"
          description="Formal proof alongside the project work — cloud fundamentals and core programming."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.id} delay={i * 0.1}>
              <GlassCard hover className="flex h-full items-start gap-4 p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gold/10 text-gold">
                  <BadgeCheck className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold leading-snug text-ink">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-ink-soft">
                    {cert.issuer}
                  </p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
