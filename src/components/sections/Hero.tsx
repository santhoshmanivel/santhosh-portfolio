import { motion } from 'framer-motion'
import { Download, ArrowRight, Github, Linkedin, ChevronDown, Database, GitBranch, Braces } from 'lucide-react'
import { personal } from '@/data/personal'
import { useTypewriter } from '@/hooks/useTypewriter'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'

const schemaNodes = [
  { id: 'profile', label: 'profile', x: 180, y: 20, w: 100, h: 40, hub: false },
  { id: 'skills', label: 'skills', x: 230, y: 100, w: 100, h: 40, hub: false },
  { id: 'projects', label: 'projects', x: 30, y: 136, w: 120, h: 48, hub: true },
  { id: 'certifications', label: 'certifications', x: 178, y: 222, w: 132, h: 40, hub: false },
  { id: 'education', label: 'education', x: 58, y: 300, w: 108, h: 40, hub: false },
  { id: 'contact', label: 'contact', x: 208, y: 352, w: 100, h: 40, hub: false },
] as const

const schemaEdges: [string, string][] = [
  ['profile', 'projects'],
  ['profile', 'skills'],
  ['skills', 'projects'],
  ['projects', 'certifications'],
  ['projects', 'education'],
  ['certifications', 'contact'],
  ['education', 'contact'],
]

function nodeCenter(id: string) {
  const node = schemaNodes.find((n) => n.id === id)!
  return { x: node.x + node.w / 2, y: node.y + node.h / 2 }
}

/** The ambient background graphic — a hand-placed ER diagram of the page's own sections. */
function SchemaGraphic() {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-md lg:h-[460px]">
      <svg
        viewBox="0 0 340 420"
        fill="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        {schemaEdges.map(([from, to], i) => {
          const a = nodeCenter(from)
          const b = nodeCenter(to)
          return (
            <motion.line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="rgb(var(--periwinkle) / 0.35)"
              strokeWidth={1.5}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 + i * 0.12, ease: 'easeInOut' }}
            />
          )
        })}

        {schemaNodes.map((node, i) => (
          <motion.g
            key={node.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9 + i * 0.1, ease: 'easeOut' }}
          >
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx={9}
              fill={node.hub ? 'rgb(var(--gold) / 0.14)' : 'rgb(var(--surface) / 0.06)'}
              stroke={node.hub ? 'rgb(var(--gold) / 0.55)' : 'rgb(var(--border) / 0.3)'}
              strokeWidth={1.2}
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + node.h / 2 + 4}
              textAnchor="middle"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize={11}
              fill={node.hub ? 'rgb(var(--gold))' : 'rgb(var(--ink-soft))'}
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </svg>

      {/* Quiet decorative icons — motion is ambient, not attention-seeking */}
      <Database
        className="absolute left-2 top-2 h-7 w-7 text-periwinkle/25 animate-float-slow"
        aria-hidden="true"
      />
      <GitBranch
        className="absolute bottom-6 right-2 h-6 w-6 text-sage/25 animate-float"
        aria-hidden="true"
      />
      <Braces
        className="absolute right-6 top-24 h-6 w-6 text-gold/25 animate-float-slow"
        aria-hidden="true"
      />
    </div>
  )
}

export function Hero() {
  const { text, showCursor } = useTypewriter(personal.roles)
  const iconLinks = [
    { label: 'GitHub', href: 'https://github.com/santhoshmanivel', Icon: Github },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/santhoshmanivel', Icon: Linkedin },
  ]

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-32 sm:pt-40 sm:pb-28"
    >
      {/* Ambient blueprint texture, faded toward the edges */}
      <div
        className="absolute inset-0 bg-schema-grid [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="absolute top-40 -left-20 h-[320px] w-[320px] rounded-full bg-periwinkle/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container relative grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/25 bg-sage/10 px-3.5 py-1.5 font-mono text-xs text-sage">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-sage" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
              </span>
              {personal.availability}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 text-balance font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]">
              Hi, I'm{' '}
              <span className="text-gold-gradient">{personal.name}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 h-8 font-mono text-lg text-periwinkle sm:text-xl">
              {text}
              {showCursor && <span className="animate-blink">_</span>}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {personal.heroIntro}
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <LinkButton
                href={personal.resumeFile}
                download
                variant="primary"
                icon={<Download className="h-4 w-4" />}
              >
                Download Resume
              </LinkButton>
              <LinkButton
                href="#contact"
                variant="secondary"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Contact Me
              </LinkButton>
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-9 flex items-center gap-5">
              {iconLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-ink-soft transition-colors hover:text-gold"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal direction="right" delay={0.3} className="hidden lg:block">
          <SchemaGraphic />
        </Reveal>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <ChevronDown className="h-5 w-5 text-ink-soft/50" />
      </motion.div>
    </section>
  )
}
