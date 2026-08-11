import { GitCommit } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { journey } from '@/data/journey'
import { cn } from '@/lib/cn'

export function CodingJourney() {
  return (
    <section id="journey" className="bg-bg-soft py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="commit_log"
          title="My Coding Journey"
          description="This one's genuinely chronological, so it gets the timeline treatment — told the way I track everything else: like a commit history."
        />

        <div className="relative mt-14 max-w-2xl">
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px bg-border/15"
            aria-hidden="true"
          />
          <ul className="space-y-8">
            {journey.map((milestone, i) => {
              const isCurrent = milestone.id === 'now'
              return (
                <Reveal key={milestone.id} delay={i * 0.06}>
                  <li className="relative pl-8">
                    <span
                      className={cn(
                        'absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border-2 bg-bg',
                        isCurrent ? 'border-gold' : 'border-periwinkle/50'
                      )}
                      aria-hidden="true"
                    >
                      {isCurrent && (
                        <GitCommit className="h-2 w-2 text-gold" />
                      )}
                    </span>

                    <p
                      className={cn(
                        'font-mono text-xs',
                        isCurrent ? 'text-gold' : 'text-sage'
                      )}
                    >
                      {milestone.commitLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-ink">
                      {milestone.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      {milestone.description}
                    </p>
                  </li>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
