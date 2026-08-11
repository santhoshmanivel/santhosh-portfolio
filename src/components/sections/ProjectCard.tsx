import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import type { Project } from '@/types'
import { GlassCard } from '@/components/ui/GlassCard'
import { ProjectLinkButton } from '@/components/ui/ProjectLinkButton'
import { Reveal } from '@/components/ui/Reveal'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Reveal delay={index * 0.08}>
      <GlassCard hover className="h-full overflow-hidden">
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold">
                {project.category}
              </span>

              <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                {project.title}
              </h3>
            </div>

            <motion.div
              whileHover={{ rotate: 8, scale: 1.08 }}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold/10 text-gold"
            >
              <ExternalLink className="h-4 w-4" />
            </motion.div>
          </div>

          <p className="mt-4 text-sm leading-6 text-ink-soft">
            {project.description}
          </p>

          {project.features && project.features.length > 0 && (
            <ul className="mt-5 space-y-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-5 text-ink-soft"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-border/40 bg-surface/40 px-2.5 py-1 font-mono text-[10px] text-ink-soft"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.github && (
              <ProjectLinkButton
                link={project.github}
                icon={<Github className="h-3.5 w-3.5" />}
                label="View Code"
              />
            )}

            {project.demo && (
              <ProjectLinkButton
                link={project.demo}
                icon={<ExternalLink className="h-3.5 w-3.5" />}
                label="Live Demo"
              />
            )}
          </div>
        </div>
      </GlassCard>
    </Reveal>
  )
}