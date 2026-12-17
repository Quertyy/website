import { CORE_STACK, EXPERIENCE } from '@/data/profile'

export const metadata = {
  title: 'Experience',
  description: 'Experience in Linux infrastructure, Rust backends, and security.',
}

export default function CareerPage() {
  return (
    <>
      <h1 className="mb-4 font-serif text-[32px] font-normal leading-[1.12] tracking-[-1.6px] sm:text-[44px]">
        Experience
      </h1>

      <ol className="border-t border-line">
        {EXPERIENCE.map((job) => (
          <li key={`${job.company}-${job.role}`} className="border-b border-line py-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="font-serif text-xl leading-[1.22] tracking-[-0.36px] sm:text-[21px]">
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent"
                  >
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </h3>
              <span className="shrink-0 font-mono text-xs text-muted">
                {job.period} · {job.location}
              </span>
            </div>
            <strong className="mt-1 block text-sm font-medium text-accent">{job.role}</strong>
            <ul className="mt-2 space-y-1.5 text-sm text-muted">
              {job.highlights.map((h) => (
                <li key={h} className="relative pl-4 before:absolute before:left-0 before:text-accent before:content-['–']">
                  {h}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <section className="mt-8 sm:mt-10">
        <h2 className="font-serif text-[23px] font-normal tracking-[-0.7px] sm:text-[26px]">Core Stack</h2>
        <dl className="mt-3.5 grid gap-4">
          {CORE_STACK.map((group) => (
            <div key={group.group} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-4">
              <dt className="text-sm font-medium text-ink">{group.group}</dt>
              <dd className="font-mono text-xs leading-[2] text-muted">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
