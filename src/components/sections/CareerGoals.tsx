import { Target, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'

const goals = [
  {
    title: 'Build Strong Software Engineering Foundations',
    description:
      'Strengthen my problem-solving, data structures, algorithms, Java, SQL, and backend development skills.',
  },
  {
    title: 'Grow as a Backend Developer',
    description:
      'Build reliable and scalable applications while deepening my understanding of Java backend development and software engineering practices.',
  },
  {
    title: 'Work on Real-World Products',
    description:
      'Contribute to meaningful software products, learn from experienced engineers, and continuously improve through practical experience.',
  },
]

export function CareerGoals() {
  return (
    <section id="career-goals" className="py-24">
      <div className="container mx-auto px-6">
        <SectionHeading
          eyebrow="09 / Career Goals"
          title="Where I'm Heading"
          description="My long-term direction as a software engineer."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {goals.map((goal, index) => (
            <Reveal key={goal.title} delay={index * 0.08}>
              <GlassCard hover className="h-full p-6">
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-lg bg-gold/10 text-gold">
                  <Target className="h-5 w-5" />
                </div>

                <h3 className="font-display text-base font-semibold text-ink">
                  {goal.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  {goal.description}
                </p>

                <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-gold">
                  Software Engineering
                  <ArrowUpRight className="h-3 w-3" />
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}