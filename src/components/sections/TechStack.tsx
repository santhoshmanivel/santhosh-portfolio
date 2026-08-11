import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'
import { buildStack as stack } from '@/data/buildStack'

export function TechStack() {
  return (
    <section id="stack" className="bg-bg-soft py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="stack_info"
          title="This Site's Tech Stack"
          description="Since 'what did you build this with' always comes up in interviews — here's the query result."
        />

        <Reveal delay={0.1}>
          <GlassCard className="mt-14 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border/10">
                    {['layer', 'technology', 'purpose'].map((head) => (
                      <th
                        key={head}
                        className="px-6 py-4 font-mono text-xs font-medium uppercase tracking-wide text-gold/80"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stack.map((row, i) => (
                    <tr
                      key={row.layer}
                      className={
                        i % 2 === 0
                          ? 'bg-transparent'
                          : 'bg-surface/[0.025]'
                      }
                    >
                      <td className="px-6 py-4 font-mono text-xs text-periwinkle">
                        {row.layer}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-ink">
                        {row.tech}
                      </td>
                      <td className="px-6 py-4 text-sm text-ink-soft">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  )
}
