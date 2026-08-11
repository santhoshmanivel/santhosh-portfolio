import { Globe, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'
import { Badge } from '@/components/ui/Badge'
import { personal, softSkills, languages } from '@/data/personal'

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="profile"
          title="About Me"
          description="The short version: a final-year engineer who likes turning messy, manual processes into clean, working systems."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5">
            {personal.about.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <GlassCard className="p-7">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-gold" />
                <h3 className="font-display text-sm font-semibold text-ink">
                  Soft Skills
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <Badge key={skill} tone="gold">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-2.5 border-t border-border/10 pt-6">
                <Globe className="h-4 w-4 text-periwinkle" />
                <h3 className="font-display text-sm font-semibold text-ink">
                  Languages
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-ink">{lang.name}</span>
                    <span className="font-mono text-xs text-ink-soft">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
