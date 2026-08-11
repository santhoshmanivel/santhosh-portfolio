import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'
import { skillCategories } from '@/data/skills'

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="# skills"
          title="Technical Skills"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal
              key={category.id}
              delay={(index % 3) * 0.08}
            >
              <GlassCard
                hover
                className="h-full p-6"
              >
                <div className="flex items-center gap-3">
                  <motion.span
                    whileHover={{
                      rotate: -8,
                      scale: 1.08,
                    }}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gold/10 text-gold"
                  >
                    <category.icon className="h-5 w-5" />
                  </motion.span>

                  <h3 className="font-display text-base font-semibold text-ink">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-6 grid gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3 rounded-lg border border-border/10 bg-surface/[0.04] px-3 py-3"
                    >
                      <skill.icon className="h-4 w-4 shrink-0 text-gold" />

                      <span className="text-sm font-medium text-ink">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}