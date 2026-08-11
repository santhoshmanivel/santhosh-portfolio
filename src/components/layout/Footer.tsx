import { Heart } from 'lucide-react'
import { personal, socialLinks, navLinks } from '@/data/personal'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/10 bg-bg-soft">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <span className="font-display text-lg font-semibold text-ink">
              {personal.name}
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
              {personal.availability}.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">
              <span aria-hidden="true">#</span>sitemap
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-soft transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">
              <span aria-hidden="true">#</span>connect
            </p>
            <ul className="space-y-2.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-gold"
                  >
                    <link.icon className="h-3.5 w-3.5" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/10 pt-6 text-xs text-ink-soft sm:flex-row">
          <p>
            © {year} {personal.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono">
            Built with
            <Heart className="h-3 w-3 fill-gold text-gold" />
            using React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
