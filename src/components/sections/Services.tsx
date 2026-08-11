import { Database, Code2, Layout, GitMerge } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'

const services = [
  {
    icon: Code2,
    title: 'Java Application Development',
    description:
      'Core Java applications with clean, maintainable CRUD logic — built the way the Employee Management System was.',
  },
  {
    icon: Database,
    title: 'Database Design & Integration',
    description:
      'MySQL schema design and secure JDBC connections, from raw tables to a working data layer an app can rely on.',
  },
  {
    icon: Layout,
    title: 'Front-End Interfaces (HTML/CSS)',
    description:
      'Clear, functional interfaces for internal tools and workflow systems — prioritizing usability over decoration.',
  },
  {
    icon: GitMerge,
    title: 'Collaborative, Version-Controlled Builds',
    description:
      'Comfortable working inside a shared Git & GitHub workflow, coordinating scope and features across a team.',
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="capabilities"
          title="What I Can Help With"
          description="Framed around what I've actually built and shipped."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.08}>
              <GlassCard hover className="h-full p-6">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-periwinkle/10 text-periwinkle">
                  <service.icon className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold leading-snug text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {service.description}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}