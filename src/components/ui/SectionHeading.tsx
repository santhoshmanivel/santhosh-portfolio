import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

interface SectionHeadingProps {
  /** Snake_case schema label, e.g. "profile" renders as "# profile" */
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

/**
 * Every section opens with this. The "# table_name" eyebrow is the site's
 * signature structural device: each section is labeled the way Santhosh
 * would name a database table, which is a small, consistent nod to his
 * actual specialty (DBMS/MySQL) rather than a decorative flourish.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
        <span className="eyebrow">
          <span aria-hidden="true">#</span>
          {eyebrow}
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-display font-semibold tracking-tight text-ink">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base text-ink-soft leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  )
}
