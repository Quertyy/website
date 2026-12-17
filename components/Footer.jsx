import Link from 'next/link'
import { SITE } from '@/data/profile'

const linkClass = 'underline-offset-4 hover:text-accent hover:underline'

export default function Footer() {
  return (
    <footer className="mx-auto mt-16 flex max-w-page flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
      <Link href="/" className="font-semibold text-ink hover:text-accent">
        {SITE.domain}
      </Link>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <a href={SITE.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          GitHub
        </a>
        <a href={SITE.links.x} target="_blank" rel="noopener noreferrer" className={linkClass}>
          X
        </a>
        <a href={SITE.links.email} className={`font-mono ${linkClass}`}>
          {SITE.links.emailDisplay}
        </a>
      </div>
    </footer>
  )
}
