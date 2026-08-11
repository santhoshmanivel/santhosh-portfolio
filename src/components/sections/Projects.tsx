import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ProjectCard } from '@/components/sections/ProjectCard'
import { projects } from '@/data/projects'

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="projects"
          title="Things I've Built"
          description="Two database-driven applications — one solo, one as part of a team — covering the full arc from a raw MySQL connection to a workflow real people used."
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.12}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
