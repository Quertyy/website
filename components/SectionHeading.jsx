import Link from 'next/link'

export default function SectionHeading({ title, href, linkLabel }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-serif text-[23px] font-normal tracking-[-0.7px] sm:text-[26px]">{title}</h2>
      {href ? (
        <Link
          href={href}
          className="text-[13px] font-medium text-accent underline-offset-4 hover:underline"
        >
          {linkLabel}
        </Link>
      ) : null}
    </div>
  )
}
