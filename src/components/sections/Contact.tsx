import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { contactMethods, personal, socialLinks } from '@/data/personal'

/**
 * This form has no backend, so "sending" builds a mailto: link from the
 * fields and hands off to the visitor's email client — fully functional
 * with zero infrastructure. To collect messages without a mail client
 * (e.g. on mobile where that's awkward), swap this handler for a service
 * like Formspree or EmailJS; see the README's "Making the contact form
 * real" section.
 */
export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${name || 'a visitor'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="contact"
          title="Let's Talk"
          description="Open to internship and full-time Software Engineering conversations — reach out however's easiest."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="space-y-4">
            {contactMethods.map((method) => (
              <GlassCard
                key={method.label}
                hover={!!method.href}
                className="flex items-center gap-4 p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold">
                  <method.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-ink-soft">{method.label}</p>
                  {method.href ? (
                    <a
                      href={method.href}
                      className="block truncate text-sm font-medium text-ink hover:text-gold"
                    >
                      {method.value}
                    </a>
                  ) : (
                    <p className="truncate text-sm font-medium text-ink-soft/70">
                      {method.value}
                    </p>
                  )}
                </div>
              </GlassCard>
            ))}

            <div className="flex gap-3 pt-2">
              {socialLinks
                .filter((s) => s.label !== 'Email')
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="grid h-11 w-11 place-items-center rounded-xl glass text-ink-soft transition-colors hover:text-gold"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <GlassCard strong className="p-7 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs text-ink-soft">
                      name
                    </span>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-border/15 bg-surface/[0.04] px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/40 focus:border-gold/40"
                      placeholder="Jane Recruiter"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs text-ink-soft">
                      email
                    </span>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-border/15 bg-surface/[0.04] px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/40 focus:border-gold/40"
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block font-mono text-xs text-ink-soft">
                    message
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none rounded-xl border border-border/15 bg-surface/[0.04] px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/40 focus:border-gold/40"
                    placeholder="Let's talk about an opportunity..."
                  />
                </label>

                <Button
                  type="submit"
                  variant="primary"
                  icon={<Send className="h-3.5 w-3.5" />}
                  className="w-full sm:w-auto"
                >
                  Send Message
                </Button>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
