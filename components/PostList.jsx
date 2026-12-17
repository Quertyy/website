import Link from 'next/link'

export default function PostList({ posts, showMeta = false }) {
  if (!posts.length) {
    return <p className="mt-4 text-sm text-muted">No posts yet.</p>
  }

  return (
    <div className="mt-2.5 border-t border-line">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/writing/${post.slug}`}
          className="group grid grid-cols-[1fr_16px] gap-1.5 border-b border-line py-[15px] text-ink sm:grid-cols-[74px_1fr_16px] sm:gap-3.5 sm:py-[19px]"
        >
          <time
            dateTime={post.date}
            className="col-span-2 font-mono text-xs leading-normal text-muted sm:col-span-1 sm:pt-1"
          >
            {post.date}
          </time>
          <div>
            <h3 className="font-serif text-xl leading-[1.22] tracking-[-0.36px] transition-colors group-hover:text-accent sm:text-[21px]">
              {post.title}
            </h3>
            {post.summary ? <p className="mt-1.5 text-sm text-muted">{post.summary}</p> : null}
            {showMeta ? (
              <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
                {post.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
                <span>· {post.readingMinutes} min read</span>
              </p>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className="text-lg text-accent transition-transform group-hover:translate-x-[3px]"
          >
            →
          </span>
        </Link>
      ))}
    </div>
  )
}
