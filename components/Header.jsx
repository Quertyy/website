'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { SITE } from '@/data/profile'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/writing', label: 'Writing' },
  { href: '/projects', label: 'Projects' },
  { href: '/career', label: 'Experience' },
]

function isActive(pathname, href) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header() {
  const pathname = usePathname() || '/'

  return (
    <header className="mx-auto grid max-w-page grid-cols-[1fr_auto] items-center gap-x-1 gap-y-3 border-b border-line pb-2.5 text-[13px] sm:flex sm:justify-between sm:gap-3.5 sm:pb-[18px]">
      <Link
        href="/"
        className="flex items-center gap-[9px] text-[19px] font-bold tracking-[-0.7px] text-ink hover:text-accent"
      >
        <Image
          src={SITE.logo}
          alt="Querty logo"
          width={38}
          height={38}
          priority
          className="h-[38px] w-[38px] shrink-0 rounded-full border border-[#d6d3cb] object-cover"
        />
        {SITE.domain}
      </Link>

      <nav
        aria-label="Main"
        className="col-span-2 row-start-2 flex items-center justify-between gap-1.5 sm:col-span-1 sm:row-start-auto sm:justify-start sm:gap-[18px]"
      >
        {NAV.map(({ href, label }) => {
          const active = isActive(pathname, href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`border-b-2 py-1.5 transition-colors hover:text-accent ${
                active ? 'border-accent font-semibold text-accent' : 'border-transparent text-ink'
              }`}
            >
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="flex items-center gap-3 text-xs text-muted">
        <a
          href={SITE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:text-accent hover:underline"
        >
          GitHub
        </a>
        <a
          href={SITE.links.x}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:text-accent hover:underline"
        >
          X
        </a>
        <a href={SITE.links.email} className="underline-offset-4 hover:text-accent hover:underline">
          Email
        </a>
      </div>
    </header>
  )
}
