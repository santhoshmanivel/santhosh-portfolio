import { Rocket, Github, Mail } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { personal } from '@/data/personal'

const readyPoints = [
  'Two end-to-end projects covering CRUD design, JDBC connections, and MySQL schemas',
  'A team-built system that shipped and earned official college recognition',
  'Hackathon experience working under real time pressure with a team',
]

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading eyebrow="availability" title="Experience" />

        <Reveal delay={0.1}>
          <GlassCard strong className="mt-14 grid gap-10 p-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold/10 text-gold">
              <Rocket className="h-6 w-6" />
            </span>

            <div>
              <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                Currently seeking Software Engineering internship and
                full-time opportunities.
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
                I haven't held a formal internship yet — but I've spent that
                time building real, working systems instead of only
                studying theory. Here's what I bring to a team on day one:
              </p>

              <ul className="mt-5 space-y-2.5">
                {readyPoints.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm text-ink-soft">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <LinkButton
                  href={`mailto:${personal.email}`}
                  variant="primary"
                  icon={<Mail className="h-3.5 w-3.5" />}
                >
                  Reach Out
                </LinkButton>
                <LinkButton
                  href="https://github.com/santhoshmanivel"
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  icon={<Github className="h-3.5 w-3.5" />}
                >
                  See My Code
                </LinkButton>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  )
}
