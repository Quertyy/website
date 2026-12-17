import { getAllPosts } from '@/lib/posts'
import { OSS_CONTRIBUTIONS, PROJECTS, SITE } from '@/data/profile'
import PostList from '@/components/PostList'
import ProjectList from '@/components/ProjectList'
import SectionHeading from '@/components/SectionHeading'

export default function Home() {
  const posts = getAllPosts().slice(0, 3)
  const featured = PROJECTS.filter((p) => p.featured)

  return (
    <>
      <div>
        <h1 className="mb-4 font-serif text-[45px] font-normal leading-[1.12] tracking-[-1.6px] sm:text-[54px]">
          {SITE.handle}
          <span className="text-accent">.</span>
        </h1>
        <p className="max-w-[595px] text-base leading-relaxed tracking-[-0.2px] sm:text-[17px]">
          {SITE.tagline}
        </p>
        <p className="mt-2 max-w-[595px] text-[15px] text-muted">{SITE.bio}</p>
        <p className="mt-3 max-w-[595px] text-sm text-muted">
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-accent align-middle" />
          Open to Rust backend, systems, or infrastructure roles — reach out by{' '}
          <a
            href={SITE.links.email}
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            email
          </a>{' '}
          or on{' '}
          <a
            href={SITE.links.x}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            X
          </a>
          .
        </p>
      </div>

      <section className="mt-8 sm:mt-10">
        <SectionHeading title="Selected Projects" href="/projects" linkLabel="All projects →" />
        <ProjectList items={featured} />
      </section>

      <section className="mt-8 sm:mt-10">
        <SectionHeading title="Open Source" href="/projects" linkLabel="All contributions →" />
        <ul className="mt-2 border-t border-line">
          {OSS_CONTRIBUTIONS.map((item) => (
            <li key={item.repo} className="border-b border-line py-3.5">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <span>
                  <code className="font-mono text-sm font-bold text-ink group-hover:text-accent">
                    {item.repo}
                  </code>
                  <span className="ml-2 font-mono text-xs text-accent">{item.role}</span>
                  <span className="mt-1 block text-sm text-muted">{item.description}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden shrink-0 font-mono text-xs text-muted group-hover:text-accent sm:inline"
                >
                  GitHub ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 sm:mt-10">
        <SectionHeading title="Writing" href="/writing" linkLabel="All writing →" />
        <PostList posts={posts} />
      </section>
    </>
  )
}
